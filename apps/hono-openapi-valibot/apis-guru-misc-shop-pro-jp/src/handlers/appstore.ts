import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const appstoreHandler = new Hono()
  .post(
    '/appstore/v1/application_charges.json',
    describeRoute({
      description:
        '「アプリ内課金」はすでにインストール済みのアプリ上において、利用者が追加の買い切りによる課金によって新たなアプリ内の機能を提供される場合などに、利用者へ買い切りの課金分の請求を行うための課金形式です。\n\nこの課金はプラン課金の情報に紐付かないため、リクエストされたタイミングで課金データが作成されます。また、同一のアプリ内課金IDで同じ利用者へ複数回請求を行うことも可能です。\n\nただし、アプリの基本機能として提供しているサービスを利用した量やその頻度などに伴って毎月異なった額の請求を行うような課金については、プラン課金の「従量による課金」の機能を使って請求を行う必要があります。\n',
      operationId: 'postApplicationCharge',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    application_charge: v.partial(
                      v.strictObject({
                        id: v.pipe(
                          v.string(),
                          v.description('課金ID'),
                          v.metadata({ examples: ['T21SUDG'] }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        point: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('ポイント請求額(税抜)'),
                          v.metadata({ examples: [500] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_application_charge'] }],
      summary: 'アプリ内課金データの作成',
      tags: ['application_charge'],
    }),
    validator(
      'json',
      v.partial(
        v.object({
          application_charge: v.partial(
            v.object({
              application_charge_source_id: v.pipe(
                v.string(),
                v.description('アプリ内課金ID'),
                v.metadata({ examples: ['5S1DAG'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appstore/v1/installation.json',
    describeRoute({
      description:
        'このAPIは OAuth のアクセストークンに紐付くアプリケーションをショップから削除します。\nこのAPIを利用した場合、ショップオーナーがアンインストールした場合と異なり、アンインストールフックは実行されません。\n代わりにアンインストールフックで通知される情報は、このAPIのレスポンスに含まれています。\n\nアンインストール時の注意点については、[アプリのアンインストール](https://app.shop-pro.jp/open_api#section/API/アプリのインストール)を参照して下さい。\n',
      operationId: 'deleteInstallation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    account_id: v.pipe(
                      v.string(),
                      v.description('アンインストールしたショップオーナーのアカウントID'),
                      v.metadata({ examples: ['PA00000000'] }),
                    ),
                    application_charge_source_id: v.pipe(
                      v.string(),
                      v.description('プラン課金ID'),
                      v.metadata({ examples: ['5S1DAG'] }),
                    ),
                    recurring_application_charge_id: v.pipe(
                      v.string(),
                      v.description('（買い切り以外の課金の場合）課金契約ID'),
                      v.metadata({ examples: ['F3WQ1S'] }),
                    ),
                    uninstalled_at: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('アンインストール日時'),
                      v.metadata({ examples: [1569920014] }),
                    ),
                    usage_charge: v.pipe(
                      v.partial(
                        v.object({
                          api_token: v.pipe(
                            v.string(),
                            v.description(
                              'アンインストール後に従量課金APIを利用いただくために必要な情報',
                            ),
                            v.metadata({ examples: ['token'] }),
                          ),
                          closing_on: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('ポイント締め日'),
                            v.metadata({ examples: [1572598664] }),
                          ),
                        }),
                      ),
                      v.description('（従量課金の場合）従量課金アンインストール情報'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'アンインストール成功',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'アプリストアアプリのアンインストール',
      tags: ['uninstallation'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appstore/v1/recurring_application_charges/:recurringApplicationChargeId/usage_charges.json',
    describeRoute({
      description:
        'アプリ内で基本機能が利用された頻度に伴って毎月の請求が変動するようなアプリの場合は「従量課金」を使って利用者に変動分の請求を行うことができます。\n※無料お試し期間中のショップに対しては従量課金データを作成できません。\n',
      operationId: 'createUsageCharge',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "usage_charge": {\n    "id": "X20SHDG",\n    "point": 10,\n    "description": "2019-04-15 メール送信",\n    "make_date": 146579000,\n    "update_date": 1494497000\n  }\n}',
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    usage_charge: v.partial(
                      v.strictObject({
                        description: v.pipe(
                          v.string(),
                          v.description('従量課金発生理由'),
                          v.metadata({ examples: ['2019/4 メール送信分'] }),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('従量課金ID'),
                          v.metadata({ examples: ['X20SHDG'] }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        point: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('ポイント請求額(税抜)'),
                          v.metadata({ examples: [100] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_application_charge'] }],
      summary: '従量課金データの作成',
      tags: ['application_charge'],
    }),
    validator('param', v.object({ recurringApplicationChargeId: v.string() })),
    validator('header', v.partial(v.object({ 'x-appstore-usage-charge-token': v.string() }))),
    validator(
      'json',
      v.partial(
        v.object({
          usage_charge: v.object({
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                '従量課金の発生理由。使用可能文字は ASCII, JIS X 0208, JIS X 0201, JIS X 0212に限ります。（[デベロッパー](https://developer.shop-pro.jp) ページに掲載される各アプリの「従量課金」一覧で登録内容を確認できます。カラーミーショップ側がこのパラメータを参照して課金の内容を確認することがあります。）',
              ),
              v.metadata({ examples: ['2019/4 メール送信分'] }),
            ),
            point: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'ポイント数（税抜）。100 円以上 100 万円以下が指定可能。このポイントに消費税を加算してショップオーナーに請求します。',
              ),
              v.metadata({ examples: [100] }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appstore/v1/script_tags.json',
    describeRoute({
      description: '',
      operationId: 'getShopScriptTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    script_tags: v.array(
                      v.partial(
                        v.strictObject({
                          account_id: v.pipe(
                            v.string(),
                            v.description('アカウントID'),
                            v.metadata({ examples: ['PA12345678'] }),
                          ),
                          display_scope: v.pipe(
                            v.picklist(['shop', 'thanks_page']),
                            v.description(
                              'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                            ),
                            v.metadata({ examples: ['shop'] }),
                          ),
                          id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('スクリプトタグID'),
                            v.metadata({ examples: [1342332] }),
                          ),
                          integrity: v.pipe(
                            v.string(),
                            v.description(
                              'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                            ),
                            v.metadata({
                              examples: [
                                'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                              ],
                            }),
                          ),
                          make_date: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('作成日時'),
                            v.metadata({ examples: [1465784944] }),
                          ),
                          oauth_application_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('OAuthアプリケーションID'),
                            v.metadata({ examples: [12] }),
                          ),
                          src: v.pipe(
                            v.string(),
                            v.description('スクリプトURL'),
                            v.metadata({ examples: ['https://example.com/example.js'] }),
                          ),
                          update_date: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('更新日時'),
                            v.metadata({ examples: [1494496809] }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['read_shop_script_tags'] }],
      summary: 'スクリプトタグの取得',
      tags: ['script'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appstore/v1/script_tags.json',
    describeRoute({
      description: '',
      operationId: 'createShopScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    script_tag: v.partial(
                      v.strictObject({
                        account_id: v.pipe(
                          v.string(),
                          v.description('アカウントID'),
                          v.metadata({ examples: ['PA12345678'] }),
                        ),
                        display_scope: v.pipe(
                          v.picklist(['shop', 'thanks_page']),
                          v.description(
                            'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                          ),
                          v.metadata({ examples: ['shop'] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('スクリプトタグID'),
                          v.metadata({ examples: [1342332] }),
                        ),
                        integrity: v.pipe(
                          v.string(),
                          v.description(
                            'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                          ),
                          v.metadata({
                            examples: [
                              'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                            ],
                          }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        oauth_application_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('OAuthアプリケーションID'),
                          v.metadata({ examples: [12] }),
                        ),
                        src: v.pipe(
                          v.string(),
                          v.description('スクリプトURL'),
                          v.metadata({ examples: ['https://example.com/example.js'] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの作成',
      tags: ['script'],
    }),
    validator(
      'json',
      v.partial(
        v.object({
          script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['shop', 'thanks_page']),
                v.description(
                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              integrity: v.pipe(
                v.string(),
                v.description(
                  'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                ),
                v.metadata({
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
              ),
              src: v.pipe(
                v.string(),
                v.description('スクリプトURL'),
                v.metadata({ examples: ['https://example.com/example.js'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appstore/v1/script_tags/:scriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'getShopScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    script_tag: v.partial(
                      v.strictObject({
                        account_id: v.pipe(
                          v.string(),
                          v.description('アカウントID'),
                          v.metadata({ examples: ['PA12345678'] }),
                        ),
                        display_scope: v.pipe(
                          v.picklist(['shop', 'thanks_page']),
                          v.description(
                            'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                          ),
                          v.metadata({ examples: ['shop'] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('スクリプトタグID'),
                          v.metadata({ examples: [1342332] }),
                        ),
                        integrity: v.pipe(
                          v.string(),
                          v.description(
                            'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                          ),
                          v.metadata({
                            examples: [
                              'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                            ],
                          }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        oauth_application_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('OAuthアプリケーションID'),
                          v.metadata({ examples: [12] }),
                        ),
                        src: v.pipe(
                          v.string(),
                          v.description('スクリプトURL'),
                          v.metadata({ examples: ['https://example.com/example.js'] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['read_shop_script_tags'] }],
      summary: 'スクリプトタグの取得',
      tags: ['script'],
    }),
    validator(
      'param',
      v.object({
        scriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appstore/v1/script_tags/:scriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'updateShopScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    script_tag: v.partial(
                      v.strictObject({
                        account_id: v.pipe(
                          v.string(),
                          v.description('アカウントID'),
                          v.metadata({ examples: ['PA12345678'] }),
                        ),
                        display_scope: v.pipe(
                          v.picklist(['shop', 'thanks_page']),
                          v.description(
                            'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                          ),
                          v.metadata({ examples: ['shop'] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('スクリプトタグID'),
                          v.metadata({ examples: [1342332] }),
                        ),
                        integrity: v.pipe(
                          v.string(),
                          v.description(
                            'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                          ),
                          v.metadata({
                            examples: [
                              'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                            ],
                          }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        oauth_application_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('OAuthアプリケーションID'),
                          v.metadata({ examples: [12] }),
                        ),
                        src: v.pipe(
                          v.string(),
                          v.description('スクリプトURL'),
                          v.metadata({ examples: ['https://example.com/example.js'] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの更新',
      tags: ['script'],
    }),
    validator(
      'param',
      v.object({
        scriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['shop', 'thanks_page']),
                v.description(
                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              integrity: v.pipe(
                v.string(),
                v.description(
                  'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                ),
                v.metadata({
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
              ),
              src: v.pipe(
                v.string(),
                v.description('スクリプトURL'),
                v.metadata({ examples: ['https://example.com/example.js'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appstore/v1/script_tags/:scriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'deleteScriptTag',
      responses: { '204': { description: 'No Content' } },
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの削除',
      tags: ['script'],
    }),
    validator(
      'param',
      v.object({
        scriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
