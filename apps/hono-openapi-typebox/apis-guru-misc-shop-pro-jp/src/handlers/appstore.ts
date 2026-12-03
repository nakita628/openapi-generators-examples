import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    application_charge: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({ description: '課金ID', examples: ['T21SUDG'] }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          point: Type.Optional(
                            Type.Integer({ description: 'ポイント請求額(税抜)', examples: [500] }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
      security: [{ OAuth2: ['write_application_charge'] }],
      summary: 'アプリ内課金データの作成',
      tags: ['application_charge'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          application_charge: Type.Optional(
            Type.Object({
              application_charge_source_id: Type.Optional(
                Type.String({ description: 'アプリ内課金ID', examples: ['5S1DAG'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    account_id: Type.Optional(
                      Type.String({
                        description: 'アンインストールしたショップオーナーのアカウントID',
                        examples: ['PA00000000'],
                      }),
                    ),
                    application_charge_source_id: Type.Optional(
                      Type.String({ description: 'プラン課金ID', examples: ['5S1DAG'] }),
                    ),
                    recurring_application_charge_id: Type.Optional(
                      Type.String({
                        description: '（買い切り以外の課金の場合）課金契約ID',
                        examples: ['F3WQ1S'],
                      }),
                    ),
                    uninstalled_at: Type.Optional(
                      Type.Integer({ description: 'アンインストール日時', examples: [1569920014] }),
                    ),
                    usage_charge: Type.Optional(
                      Type.Object(
                        {
                          api_token: Type.Optional(
                            Type.String({
                              description:
                                'アンインストール後に従量課金APIを利用いただくために必要な情報',
                              examples: ['token'],
                            }),
                          ),
                          closing_on: Type.Optional(
                            Type.Integer({ description: 'ポイント締め日', examples: [1572598664] }),
                          ),
                        },
                        { description: '（従量課金の場合）従量課金アンインストール情報' },
                      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    usage_charge: Type.Optional(
                      Type.Object(
                        {
                          description: Type.Optional(
                            Type.String({
                              description: '従量課金発生理由',
                              examples: ['2019/4 メール送信分'],
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: '従量課金ID', examples: ['X20SHDG'] }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          point: Type.Optional(
                            Type.Integer({ description: 'ポイント請求額(税抜)', examples: [100] }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
      security: [{ OAuth2: ['write_application_charge'] }],
      summary: '従量課金データの作成',
      tags: ['application_charge'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ recurringApplicationChargeId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-appstore-usage-charge-token': Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          usage_charge: Type.Optional(
            Type.Object({
              description: Type.String({
                maxLength: 50,
                description:
                  '従量課金の発生理由。使用可能文字は ASCII, JIS X 0208, JIS X 0201, JIS X 0212に限ります。（[デベロッパー](https://developer.shop-pro.jp) ページに掲載される各アプリの「従量課金」一覧で登録内容を確認できます。カラーミーショップ側がこのパラメータを参照して課金の内容を確認することがあります。）',
                examples: ['2019/4 メール送信分'],
              }),
              point: Type.Integer({
                description:
                  'ポイント数（税抜）。100 円以上 100 万円以下が指定可能。このポイントに消費税を加算してショップオーナーに請求します。',
                examples: [100],
              }),
            }),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    script_tags: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            account_id: Type.Optional(
                              Type.String({
                                description: 'アカウントID',
                                examples: ['PA12345678'],
                              }),
                            ),
                            display_scope: Type.Optional(
                              Type.Union([Type.Literal('shop'), Type.Literal('thanks_page')], {
                                description:
                                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                                examples: ['shop'],
                              }),
                            ),
                            id: Type.Optional(
                              Type.Integer({
                                description: 'スクリプトタグID',
                                examples: [1342332],
                              }),
                            ),
                            integrity: Type.Optional(
                              Type.String({
                                description:
                                  'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                                examples: [
                                  'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                                ],
                              }),
                            ),
                            make_date: Type.Optional(
                              Type.Integer({ description: '作成日時', examples: [1465784944] }),
                            ),
                            oauth_application_id: Type.Optional(
                              Type.Integer({
                                description: 'OAuthアプリケーションID',
                                examples: [12],
                              }),
                            ),
                            src: Type.Optional(
                              Type.String({
                                description: 'スクリプトURL',
                                examples: ['https://example.com/example.js'],
                              }),
                            ),
                            update_date: Type.Optional(
                              Type.Integer({ description: '更新日時', examples: [1494496809] }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    script_tag: Type.Optional(
                      Type.Object(
                        {
                          account_id: Type.Optional(
                            Type.String({ description: 'アカウントID', examples: ['PA12345678'] }),
                          ),
                          display_scope: Type.Optional(
                            Type.Union([Type.Literal('shop'), Type.Literal('thanks_page')], {
                              description:
                                'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                              examples: ['shop'],
                            }),
                          ),
                          id: Type.Optional(
                            Type.Integer({ description: 'スクリプトタグID', examples: [1342332] }),
                          ),
                          integrity: Type.Optional(
                            Type.String({
                              description:
                                'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                              examples: [
                                'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                              ],
                            }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          oauth_application_id: Type.Optional(
                            Type.Integer({
                              description: 'OAuthアプリケーションID',
                              examples: [12],
                            }),
                          ),
                          src: Type.Optional(
                            Type.String({
                              description: 'スクリプトURL',
                              examples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの作成',
      tags: ['script'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          script_tag: Type.Optional(
            Type.Object({
              display_scope: Type.Optional(
                Type.Union([Type.Literal('shop'), Type.Literal('thanks_page')], {
                  description:
                    'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                  examples: ['shop'],
                }),
              ),
              integrity: Type.Optional(
                Type.String({
                  description:
                    'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
              ),
              src: Type.Optional(
                Type.String({
                  description: 'スクリプトURL',
                  examples: ['https://example.com/example.js'],
                }),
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
                toStandardSchemaV1(
                  Type.Object({
                    script_tag: Type.Optional(
                      Type.Object(
                        {
                          account_id: Type.Optional(
                            Type.String({ description: 'アカウントID', examples: ['PA12345678'] }),
                          ),
                          display_scope: Type.Optional(
                            Type.Union([Type.Literal('shop'), Type.Literal('thanks_page')], {
                              description:
                                'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                              examples: ['shop'],
                            }),
                          ),
                          id: Type.Optional(
                            Type.Integer({ description: 'スクリプトタグID', examples: [1342332] }),
                          ),
                          integrity: Type.Optional(
                            Type.String({
                              description:
                                'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                              examples: [
                                'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                              ],
                            }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          oauth_application_id: Type.Optional(
                            Type.Integer({
                              description: 'OAuthアプリケーションID',
                              examples: [12],
                            }),
                          ),
                          src: Type.Optional(
                            Type.String({
                              description: 'スクリプトURL',
                              examples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          scriptTagId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    script_tag: Type.Optional(
                      Type.Object(
                        {
                          account_id: Type.Optional(
                            Type.String({ description: 'アカウントID', examples: ['PA12345678'] }),
                          ),
                          display_scope: Type.Optional(
                            Type.Union([Type.Literal('shop'), Type.Literal('thanks_page')], {
                              description:
                                'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                              examples: ['shop'],
                            }),
                          ),
                          id: Type.Optional(
                            Type.Integer({ description: 'スクリプトタグID', examples: [1342332] }),
                          ),
                          integrity: Type.Optional(
                            Type.String({
                              description:
                                'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                              examples: [
                                'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                              ],
                            }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          oauth_application_id: Type.Optional(
                            Type.Integer({
                              description: 'OAuthアプリケーションID',
                              examples: [12],
                            }),
                          ),
                          src: Type.Optional(
                            Type.String({
                              description: 'スクリプトURL',
                              examples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの更新',
      tags: ['script'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          scriptTagId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          script_tag: Type.Optional(
            Type.Object({
              display_scope: Type.Optional(
                Type.Union([Type.Literal('shop'), Type.Literal('thanks_page')], {
                  description:
                    'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                  examples: ['shop'],
                }),
              ),
              integrity: Type.Optional(
                Type.String({
                  description:
                    'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
              ),
              src: Type.Optional(
                Type.String({
                  description: 'スクリプトURL',
                  examples: ['https://example.com/example.js'],
                }),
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
      toStandardSchemaV1(
        Type.Object({
          scriptTagId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
