import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    application_charge: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '課金ID',
                              jsonSchemaExamples: ['T21SUDG'],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          point: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'ポイント請求額(税抜)',
                              jsonSchemaExamples: [500],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['id', 'make_date', 'point', 'update_date'].includes(key),
                          ),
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
      security: [{ OAuth2: ['write_application_charge'] }],
      summary: 'アプリ内課金データの作成',
      tags: ['application_charge'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application_charge: Schema.optionalKey(
            Schema.Struct({
              application_charge_source_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'アプリ内課金ID',
                  jsonSchemaExamples: ['5S1DAG'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    account_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'アンインストールしたショップオーナーのアカウントID',
                        jsonSchemaExamples: ['PA00000000'],
                      }),
                    ),
                    application_charge_source_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'プラン課金ID',
                        jsonSchemaExamples: ['5S1DAG'],
                      }),
                    ),
                    recurring_application_charge_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: '（買い切り以外の課金の場合）課金契約ID',
                        jsonSchemaExamples: ['F3WQ1S'],
                      }),
                    ),
                    uninstalled_at: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'アンインストール日時',
                        jsonSchemaExamples: [1569920014],
                      }),
                    ),
                    usage_charge: Schema.optionalKey(
                      Schema.Struct({
                        api_token: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'アンインストール後に従量課金APIを利用いただくために必要な情報',
                            jsonSchemaExamples: ['token'],
                          }),
                        ),
                        closing_on: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'ポイント締め日',
                            jsonSchemaExamples: [1572598664],
                          }),
                        ),
                      }).annotate({
                        description: '（従量課金の場合）従量課金アンインストール情報',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    usage_charge: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '従量課金発生理由',
                              jsonSchemaExamples: ['2019/4 メール送信分'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: '従量課金ID',
                              jsonSchemaExamples: ['X20SHDG'],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          point: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'ポイント請求額(税抜)',
                              jsonSchemaExamples: [100],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['description', 'id', 'make_date', 'point', 'update_date'].includes(
                              key,
                            ),
                          ),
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
      security: [{ OAuth2: ['write_application_charge'] }],
      summary: '従量課金データの作成',
      tags: ['application_charge'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ recurringApplicationChargeId: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-appstore-usage-charge-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_charge: Schema.optionalKey(
            Schema.Struct({
              description: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  '従量課金の発生理由。使用可能文字は ASCII, JIS X 0208, JIS X 0201, JIS X 0212に限ります。（[デベロッパー](https://developer.shop-pro.jp) ページに掲載される各アプリの「従量課金」一覧で登録内容を確認できます。カラーミーショップ側がこのパラメータを参照して課金の内容を確認することがあります。）',
                jsonSchemaExamples: ['2019/4 メール送信分'],
              }),
              point: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'ポイント数（税抜）。100 円以上 100 万円以下が指定可能。このポイントに消費税を加算してショップオーナーに請求します。',
                jsonSchemaExamples: [100],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    script_tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            account_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'アカウントID',
                                jsonSchemaExamples: ['PA12345678'],
                              }),
                            ),
                            display_scope: Schema.optionalKey(
                              Schema.Literals(['shop', 'thanks_page']).annotate({
                                description:
                                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                                jsonSchemaExamples: ['shop'],
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'スクリプトタグID',
                                jsonSchemaExamples: [1342332],
                              }),
                            ),
                            integrity: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                                jsonSchemaExamples: [
                                  'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                                ],
                              }),
                            ),
                            make_date: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: '作成日時',
                                jsonSchemaExamples: [1465784944],
                              }),
                            ),
                            oauth_application_id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'OAuthアプリケーションID',
                                jsonSchemaExamples: [12],
                              }),
                            ),
                            src: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'スクリプトURL',
                                jsonSchemaExamples: ['https://example.com/example.js'],
                              }),
                            ),
                            update_date: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: '更新日時',
                                jsonSchemaExamples: [1494496809],
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'account_id',
                                'display_scope',
                                'id',
                                'integrity',
                                'make_date',
                                'oauth_application_id',
                                'src',
                                'update_date',
                              ].includes(key),
                            ),
                          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    script_tag: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          account_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'アカウントID',
                              jsonSchemaExamples: ['PA12345678'],
                            }),
                          ),
                          display_scope: Schema.optionalKey(
                            Schema.Literals(['shop', 'thanks_page']).annotate({
                              description:
                                'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                              jsonSchemaExamples: ['shop'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'スクリプトタグID',
                              jsonSchemaExamples: [1342332],
                            }),
                          ),
                          integrity: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                              jsonSchemaExamples: [
                                'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                              ],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          oauth_application_id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'OAuthアプリケーションID',
                              jsonSchemaExamples: [12],
                            }),
                          ),
                          src: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'スクリプトURL',
                              jsonSchemaExamples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'account_id',
                              'display_scope',
                              'id',
                              'integrity',
                              'make_date',
                              'oauth_application_id',
                              'src',
                              'update_date',
                            ].includes(key),
                          ),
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
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの作成',
      tags: ['script'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['shop', 'thanks_page']).annotate({
                  description:
                    'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              integrity: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                  jsonSchemaExamples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
              ),
              src: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'スクリプトURL',
                  jsonSchemaExamples: ['https://example.com/example.js'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    script_tag: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          account_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'アカウントID',
                              jsonSchemaExamples: ['PA12345678'],
                            }),
                          ),
                          display_scope: Schema.optionalKey(
                            Schema.Literals(['shop', 'thanks_page']).annotate({
                              description:
                                'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                              jsonSchemaExamples: ['shop'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'スクリプトタグID',
                              jsonSchemaExamples: [1342332],
                            }),
                          ),
                          integrity: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                              jsonSchemaExamples: [
                                'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                              ],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          oauth_application_id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'OAuthアプリケーションID',
                              jsonSchemaExamples: [12],
                            }),
                          ),
                          src: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'スクリプトURL',
                              jsonSchemaExamples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'account_id',
                              'display_scope',
                              'id',
                              'integrity',
                              'make_date',
                              'oauth_application_id',
                              'src',
                              'update_date',
                            ].includes(key),
                          ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    script_tag: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          account_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'アカウントID',
                              jsonSchemaExamples: ['PA12345678'],
                            }),
                          ),
                          display_scope: Schema.optionalKey(
                            Schema.Literals(['shop', 'thanks_page']).annotate({
                              description:
                                'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                              jsonSchemaExamples: ['shop'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'スクリプトタグID',
                              jsonSchemaExamples: [1342332],
                            }),
                          ),
                          integrity: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                              jsonSchemaExamples: [
                                'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                              ],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          oauth_application_id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'OAuthアプリケーションID',
                              jsonSchemaExamples: [12],
                            }),
                          ),
                          src: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'スクリプトURL',
                              jsonSchemaExamples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'account_id',
                              'display_scope',
                              'id',
                              'integrity',
                              'make_date',
                              'oauth_application_id',
                              'src',
                              'update_date',
                            ].includes(key),
                          ),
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
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの更新',
      tags: ['script'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['shop', 'thanks_page']).annotate({
                  description:
                    'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              integrity: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                  jsonSchemaExamples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
              ),
              src: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'スクリプトURL',
                  jsonSchemaExamples: ['https://example.com/example.js'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
