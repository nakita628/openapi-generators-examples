import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApplicationChargeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: '課金ID', jsonSchemaExamples: ['T21SUDG'] }),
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
    Object.keys(input).every((key) => ['id', 'make_date', 'point', 'update_date'].includes(key)),
  ),
)

export type ApplicationCharge = Schema.Schema.Type<typeof ApplicationChargeSchema>

export const CartScriptTagSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'アカウントID', jsonSchemaExamples: ['PA12345678'] }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'スクリプトタグID',
        jsonSchemaExamples: [1342332],
      }),
    ),
    integrity: Schema.optionalKey(
      Schema.String.annotate({
        description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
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
        'id',
        'integrity',
        'make_date',
        'oauth_application_id',
        'src',
        'update_date',
      ].includes(key),
    ),
  ),
)

export type CartScriptTag = Schema.Schema.Type<typeof CartScriptTagSchema>

export const InlineScriptTagSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'アカウントID', jsonSchemaExamples: ['PA04511366'] }),
    ),
    display_scope: Schema.optionalKey(
      Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
        description:
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        jsonSchemaExamples: ['shop'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'インラインスクリプトタグID',
        jsonSchemaExamples: [1342332],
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
        description: 'アプリID',
        jsonSchemaExamples: [8102],
      }),
    ),
    script: Schema.optionalKey(
      Schema.String.annotate({
        description: 'インラインスクリプト',
        jsonSchemaExamples: ['console.log("aaaaa")'],
      }),
    ),
    trigger_event: Schema.optionalKey(
      Schema.Literal('object_builded').annotate({
        description:
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        jsonSchemaExamples: ['object_builded'],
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
        'make_date',
        'oauth_application_id',
        'script',
        'trigger_event',
        'update_date',
      ].includes(key),
    ),
  ),
)

export type InlineScriptTag = Schema.Schema.Type<typeof InlineScriptTagSchema>

export const ScriptTagSchema = Schema.StructWithRest(
  Schema.Struct({
    display_scope: Schema.optionalKey(
      Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
        description:
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        jsonSchemaExamples: ['shop'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'スクリプトタグID',
        jsonSchemaExamples: [1342332],
      }),
    ),
    make_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '作成日時',
        jsonSchemaExamples: [1465784944],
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
      ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(key),
    ),
  ),
)

export type ScriptTag = Schema.Schema.Type<typeof ScriptTagSchema>

export const ShopScriptTagSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'アカウントID', jsonSchemaExamples: ['PA12345678'] }),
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
        description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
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
)

export type ShopScriptTag = Schema.Schema.Type<typeof ShopScriptTagSchema>

export const UsageChargeSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: '従量課金発生理由',
        jsonSchemaExamples: ['2019/4 メール送信分'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: '従量課金ID', jsonSchemaExamples: ['X20SHDG'] }),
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
      ['description', 'id', 'make_date', 'point', 'update_date'].includes(key),
    ),
  ),
)

export type UsageCharge = Schema.Schema.Type<typeof UsageChargeSchema>

export const InlineScriptTagIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const RecurringApplicationChargeIdParamsSchema = Schema.String
export const ScriptTagIdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())

export const OAuth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.shop-pro.jp/oauth/authorize',
      scopes: {
        read_inline_script_tags: 'インラインスクリプトタグの取得',
        read_script_tags: 'スクリプトタグの取得(deprecated)',
        read_shop_script_tags: 'ショップページへのスクリプトタグの取得',
        write_application_charge: '課金データを作成',
        write_inline_script_tags: 'インラインスクリプトタグの登録',
        write_script_tags: 'スクリプトタグの登録(deprecated)',
        write_shop_script_tags: 'ショップページへのスクリプトタグの登録',
      },
      tokenUrl: 'https://api.shop-pro.jp/oauth/token',
    },
  },
  type: 'oauth2',
}

export const CreateScriptTagScriptTagRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        script_tag: Schema.optionalKey(
          Schema.Struct({
            display_scope: Schema.optionalKey(
              Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                jsonSchemaExamples: ['shop'],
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
    },
  },
  description: '作成するスクリプトタグの情報',
}
export const CreateShopScriptTagScriptTagRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: '作成するスクリプトタグの情報',
}

export const postAppstoreV1ApplicationChargesJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      application_charge: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: '課金ID', jsonSchemaExamples: ['T21SUDG'] }),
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
})

export const deleteAppstoreV1InstallationJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'アンインストールしたショップオーナーのアカウントID',
          jsonSchemaExamples: ['PA00000000'],
        }),
      ),
      application_charge_source_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'プラン課金ID', jsonSchemaExamples: ['5S1DAG'] }),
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
              description: 'アンインストール後に従量課金APIを利用いただくために必要な情報',
              jsonSchemaExamples: ['token'],
            }),
          ),
          closing_on: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'ポイント締め日',
              jsonSchemaExamples: [1572598664],
            }),
          ),
        }).annotate({ description: '（従量課金の場合）従量課金アンインストール情報' }),
      ),
    }),
  ),
})

export const postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ recurringApplicationChargeId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-appstore-usage-charge-token': Schema.optionalKey(Schema.String) }),
    ),
    json: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(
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
                ['description', 'id', 'make_date', 'point', 'update_date'].includes(key),
              ),
            ),
          ),
        ),
      }),
    ),
  })

export const getAppstoreV1ScriptTagsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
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
                  description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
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
})

export const postAppstoreV1ScriptTagsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
                description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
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
})

export const getAppstoreV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
                description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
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
})

export const putAppstoreV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
                description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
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
})

export const deleteAppstoreV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const getV1InlineScriptTagsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      inline_script_tags: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              account_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'アカウントID',
                  jsonSchemaExamples: ['PA04511366'],
                }),
              ),
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                  description:
                    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'インラインスクリプトタグID',
                  jsonSchemaExamples: [1342332],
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
                  description: 'アプリID',
                  jsonSchemaExamples: [8102],
                }),
              ),
              script: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'インラインスクリプト',
                  jsonSchemaExamples: ['console.log("aaaaa")'],
                }),
              ),
              trigger_event: Schema.optionalKey(
                Schema.Literal('object_builded').annotate({
                  description:
                    'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                  jsonSchemaExamples: ['object_builded'],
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
                  'make_date',
                  'oauth_application_id',
                  'script',
                  'trigger_event',
                  'update_date',
                ].includes(key),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const postV1InlineScriptTagsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      inline_script_tag: Schema.optionalKey(
        Schema.Struct({
          display_scope: Schema.optionalKey(
            Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
              description:
                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              jsonSchemaExamples: ['shop'],
            }),
          ),
          script: Schema.optionalKey(
            Schema.String.annotate({
              description: 'インラインスクリプト',
              jsonSchemaExamples: ['console.log("aaaaa")'],
            }),
          ),
          trigger_event: Schema.optionalKey(
            Schema.Literal('object_builded').annotate({
              description:
                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
              jsonSchemaExamples: ['object_builded'],
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      inline_script_tag: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'アカウントID',
                jsonSchemaExamples: ['PA04511366'],
              }),
            ),
            display_scope: Schema.optionalKey(
              Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                jsonSchemaExamples: ['shop'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'インラインスクリプトタグID',
                jsonSchemaExamples: [1342332],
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
                description: 'アプリID',
                jsonSchemaExamples: [8102],
              }),
            ),
            script: Schema.optionalKey(
              Schema.String.annotate({
                description: 'インラインスクリプト',
                jsonSchemaExamples: ['console.log("aaaaa")'],
              }),
            ),
            trigger_event: Schema.optionalKey(
              Schema.Literal('object_builded').annotate({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                jsonSchemaExamples: ['object_builded'],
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
                'make_date',
                'oauth_application_id',
                'script',
                'trigger_event',
                'update_date',
              ].includes(key),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const getV1InlineScriptTagsInlineScriptTagIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inlineScriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      inline_script_tag: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'アカウントID',
                jsonSchemaExamples: ['PA04511366'],
              }),
            ),
            display_scope: Schema.optionalKey(
              Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                jsonSchemaExamples: ['shop'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'インラインスクリプトタグID',
                jsonSchemaExamples: [1342332],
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
                description: 'アプリID',
                jsonSchemaExamples: [8102],
              }),
            ),
            script: Schema.optionalKey(
              Schema.String.annotate({
                description: 'インラインスクリプト',
                jsonSchemaExamples: ['console.log("aaaaa")'],
              }),
            ),
            trigger_event: Schema.optionalKey(
              Schema.Literal('object_builded').annotate({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                jsonSchemaExamples: ['object_builded'],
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
                'make_date',
                'oauth_application_id',
                'script',
                'trigger_event',
                'update_date',
              ].includes(key),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const putV1InlineScriptTagsInlineScriptTagIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inlineScriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      inline_script_tag: Schema.optionalKey(
        Schema.Struct({
          display_scope: Schema.optionalKey(
            Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
              description:
                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              jsonSchemaExamples: ['shop'],
            }),
          ),
          script: Schema.optionalKey(
            Schema.String.annotate({
              description: 'インラインスクリプト',
              jsonSchemaExamples: ['console.log("aaaaa")'],
            }),
          ),
          trigger_event: Schema.optionalKey(
            Schema.Literal('object_builded').annotate({
              description:
                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
              jsonSchemaExamples: ['object_builded'],
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      inline_script_tag: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'アカウントID',
                jsonSchemaExamples: ['PA04511366'],
              }),
            ),
            display_scope: Schema.optionalKey(
              Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                jsonSchemaExamples: ['shop'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'インラインスクリプトタグID',
                jsonSchemaExamples: [1342332],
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
                description: 'アプリID',
                jsonSchemaExamples: [8102],
              }),
            ),
            script: Schema.optionalKey(
              Schema.String.annotate({
                description: 'インラインスクリプト',
                jsonSchemaExamples: ['console.log("aaaaa")'],
              }),
            ),
            trigger_event: Schema.optionalKey(
              Schema.Literal('object_builded').annotate({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                jsonSchemaExamples: ['object_builded'],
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
                'make_date',
                'oauth_application_id',
                'script',
                'trigger_event',
                'update_date',
              ].includes(key),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const deleteV1InlineScriptTagsInlineScriptTagIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inlineScriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
})

export const getV1ScriptTagsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      script_tags: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'スクリプトタグID',
                  jsonSchemaExamples: [1342332],
                }),
              ),
              make_date: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: '作成日時',
                  jsonSchemaExamples: [1465784944],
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
                ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(key),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const postV1ScriptTagsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      script_tag: Schema.optionalKey(
        Schema.Struct({
          display_scope: Schema.optionalKey(
            Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
              description:
                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              jsonSchemaExamples: ['shop'],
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      script_tag: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            display_scope: Schema.optionalKey(
              Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                jsonSchemaExamples: ['shop'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'スクリプトタグID',
                jsonSchemaExamples: [1342332],
              }),
            ),
            make_date: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: '作成日時',
                jsonSchemaExamples: [1465784944],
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
              ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(key),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const getV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      script_tag: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            display_scope: Schema.optionalKey(
              Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                jsonSchemaExamples: ['shop'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'スクリプトタグID',
                jsonSchemaExamples: [1342332],
              }),
            ),
            make_date: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: '作成日時',
                jsonSchemaExamples: [1465784944],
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
              ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(key),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const putV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      script_tag: Schema.optionalKey(
        Schema.Struct({
          display_scope: Schema.optionalKey(
            Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
              description:
                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              jsonSchemaExamples: ['shop'],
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      script_tag: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            display_scope: Schema.optionalKey(
              Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                jsonSchemaExamples: ['shop'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'スクリプトタグID',
                jsonSchemaExamples: [1342332],
              }),
            ),
            make_date: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: '作成日時',
                jsonSchemaExamples: [1465784944],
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
              ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(key),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const deleteV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})
