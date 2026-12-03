import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApplicationChargeSchema = z.strictObject({
  id: z
    .string()
    .meta({ description: '課金ID', examples: ['T21SUDG'] })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  point: z
    .int()
    .meta({ description: 'ポイント請求額(税抜)', examples: [500] })
    .exactOptional(),
  update_date: z
    .int()
    .meta({ description: '更新日時', examples: [1494496809] })
    .exactOptional(),
})

export type ApplicationCharge = z.infer<typeof ApplicationChargeSchema>

export const CartScriptTagSchema = z.strictObject({
  account_id: z
    .string()
    .meta({ description: 'アカウントID', examples: ['PA12345678'] })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'スクリプトタグID', examples: [1342332] })
    .exactOptional(),
  integrity: z
    .string()
    .meta({
      description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
      examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
    })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  oauth_application_id: z
    .int()
    .meta({ description: 'OAuthアプリケーションID', examples: [12] })
    .exactOptional(),
  src: z
    .string()
    .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
    .exactOptional(),
  update_date: z
    .int()
    .meta({ description: '更新日時', examples: [1494496809] })
    .exactOptional(),
})

export type CartScriptTag = z.infer<typeof CartScriptTagSchema>

export const InlineScriptTagSchema = z.strictObject({
  account_id: z
    .string()
    .meta({ description: 'アカウントID', examples: ['PA04511366'] })
    .exactOptional(),
  display_scope: z
    .enum(['all', 'thanks_page', 'cart'])
    .meta({
      description:
        'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
      examples: ['shop'],
    })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  oauth_application_id: z
    .int()
    .meta({ description: 'アプリID', examples: [8102] })
    .exactOptional(),
  script: z
    .string()
    .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
    .exactOptional(),
  trigger_event: z
    .literal('object_builded')
    .meta({
      description:
        'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
      examples: ['object_builded'],
    })
    .exactOptional(),
  update_date: z
    .int()
    .meta({ description: '更新日時', examples: [1494496809] })
    .exactOptional(),
})

export type InlineScriptTag = z.infer<typeof InlineScriptTagSchema>

export const ScriptTagSchema = z.strictObject({
  display_scope: z
    .enum(['all', 'shop', 'thanks_page', 'cart'])
    .meta({
      description:
        'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
      examples: ['shop'],
    })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'スクリプトタグID', examples: [1342332] })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  src: z
    .string()
    .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
    .exactOptional(),
  update_date: z
    .int()
    .meta({ description: '更新日時', examples: [1494496809] })
    .exactOptional(),
})

export type ScriptTag = z.infer<typeof ScriptTagSchema>

export const ShopScriptTagSchema = z.strictObject({
  account_id: z
    .string()
    .meta({ description: 'アカウントID', examples: ['PA12345678'] })
    .exactOptional(),
  display_scope: z
    .enum(['shop', 'thanks_page'])
    .meta({
      description:
        'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
      examples: ['shop'],
    })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'スクリプトタグID', examples: [1342332] })
    .exactOptional(),
  integrity: z
    .string()
    .meta({
      description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
      examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
    })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  oauth_application_id: z
    .int()
    .meta({ description: 'OAuthアプリケーションID', examples: [12] })
    .exactOptional(),
  src: z
    .string()
    .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
    .exactOptional(),
  update_date: z
    .int()
    .meta({ description: '更新日時', examples: [1494496809] })
    .exactOptional(),
})

export type ShopScriptTag = z.infer<typeof ShopScriptTagSchema>

export const UsageChargeSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: '従量課金発生理由', examples: ['2019/4 メール送信分'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: '従量課金ID', examples: ['X20SHDG'] })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  point: z
    .int()
    .meta({ description: 'ポイント請求額(税抜)', examples: [100] })
    .exactOptional(),
  update_date: z
    .int()
    .meta({ description: '更新日時', examples: [1494496809] })
    .exactOptional(),
})

export type UsageCharge = z.infer<typeof UsageChargeSchema>

export const InlineScriptTagIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const RecurringApplicationChargeIdParamsSchema = z.string()
export const ScriptTagIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)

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
      schema: z.object({
        script_tag: z
          .object({
            display_scope: z
              .enum(['all', 'shop', 'thanks_page', 'cart'])
              .meta({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            src: z
              .string()
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
  description: '作成するスクリプトタグの情報',
}
export const CreateShopScriptTagScriptTagRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        script_tag: z
          .object({
            display_scope: z
              .enum(['shop', 'thanks_page'])
              .meta({
                description:
                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            integrity: z
              .string()
              .meta({
                description:
                  'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                examples: [
                  'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                ],
              })
              .exactOptional(),
            src: z
              .string()
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    },
  },
  description: '作成するスクリプトタグの情報',
}

export const postAppstoreV1ApplicationChargesJsonHandler = defineHandler({
  json: z.object({
    application_charge: z
      .object({
        application_charge_source_id: z
          .string()
          .meta({ description: 'アプリ内課金ID', examples: ['5S1DAG'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    application_charge: z
      .strictObject({
        id: z
          .string()
          .meta({ description: '課金ID', examples: ['T21SUDG'] })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        point: z
          .int()
          .meta({ description: 'ポイント請求額(税抜)', examples: [500] })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteAppstoreV1InstallationJsonHandler = defineHandler({
  response: z.object({
    account_id: z
      .string()
      .meta({
        description: 'アンインストールしたショップオーナーのアカウントID',
        examples: ['PA00000000'],
      })
      .exactOptional(),
    application_charge_source_id: z
      .string()
      .meta({ description: 'プラン課金ID', examples: ['5S1DAG'] })
      .exactOptional(),
    recurring_application_charge_id: z
      .string()
      .meta({ description: '（買い切り以外の課金の場合）課金契約ID', examples: ['F3WQ1S'] })
      .exactOptional(),
    uninstalled_at: z
      .int()
      .meta({ description: 'アンインストール日時', examples: [1569920014] })
      .exactOptional(),
    usage_charge: z
      .object({
        api_token: z
          .string()
          .meta({
            description: 'アンインストール後に従量課金APIを利用いただくために必要な情報',
            examples: ['token'],
          })
          .exactOptional(),
        closing_on: z
          .int()
          .meta({ description: 'ポイント締め日', examples: [1572598664] })
          .exactOptional(),
      })
      .meta({ description: '（従量課金の場合）従量課金アンインストール情報' })
      .exactOptional(),
  }),
})

export const postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonHandler =
  defineHandler({
    param: z.object({ recurringApplicationChargeId: z.string() }),
    header: z.object({ 'x-appstore-usage-charge-token': z.string().exactOptional() }),
    json: z.object({
      usage_charge: z
        .object({
          description: z
            .string()
            .max(50)
            .meta({
              description:
                '従量課金の発生理由。使用可能文字は ASCII, JIS X 0208, JIS X 0201, JIS X 0212に限ります。（[デベロッパー](https://developer.shop-pro.jp) ページに掲載される各アプリの「従量課金」一覧で登録内容を確認できます。カラーミーショップ側がこのパラメータを参照して課金の内容を確認することがあります。）',
              examples: ['2019/4 メール送信分'],
            }),
          point: z
            .int()
            .meta({
              description:
                'ポイント数（税抜）。100 円以上 100 万円以下が指定可能。このポイントに消費税を加算してショップオーナーに請求します。',
              examples: [100],
            }),
        })
        .exactOptional(),
    }),
    response: z.object({
      usage_charge: z
        .strictObject({
          description: z
            .string()
            .meta({ description: '従量課金発生理由', examples: ['2019/4 メール送信分'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: '従量課金ID', examples: ['X20SHDG'] })
            .exactOptional(),
          make_date: z
            .int()
            .meta({ description: '作成日時', examples: [1465784944] })
            .exactOptional(),
          point: z
            .int()
            .meta({ description: 'ポイント請求額(税抜)', examples: [100] })
            .exactOptional(),
          update_date: z
            .int()
            .meta({ description: '更新日時', examples: [1494496809] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  })

export const getAppstoreV1ScriptTagsJsonHandler = defineHandler({
  response: z.object({
    script_tags: z
      .array(
        z.strictObject({
          account_id: z
            .string()
            .meta({ description: 'アカウントID', examples: ['PA12345678'] })
            .exactOptional(),
          display_scope: z
            .enum(['shop', 'thanks_page'])
            .meta({
              description:
                'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
              examples: ['shop'],
            })
            .exactOptional(),
          id: z
            .int()
            .meta({ description: 'スクリプトタグID', examples: [1342332] })
            .exactOptional(),
          integrity: z
            .string()
            .meta({
              description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
              examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
            })
            .exactOptional(),
          make_date: z
            .int()
            .meta({ description: '作成日時', examples: [1465784944] })
            .exactOptional(),
          oauth_application_id: z
            .int()
            .meta({ description: 'OAuthアプリケーションID', examples: [12] })
            .exactOptional(),
          src: z
            .string()
            .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
            .exactOptional(),
          update_date: z
            .int()
            .meta({ description: '更新日時', examples: [1494496809] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postAppstoreV1ScriptTagsJsonHandler = defineHandler({
  json: z.object({
    script_tag: z
      .object({
        display_scope: z
          .enum(['shop', 'thanks_page'])
          .meta({
            description:
              'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        integrity: z
          .string()
          .meta({
            description:
              'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
            examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
          })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    script_tag: z
      .strictObject({
        account_id: z
          .string()
          .meta({ description: 'アカウントID', examples: ['PA12345678'] })
          .exactOptional(),
        display_scope: z
          .enum(['shop', 'thanks_page'])
          .meta({
            description:
              'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'スクリプトタグID', examples: [1342332] })
          .exactOptional(),
        integrity: z
          .string()
          .meta({
            description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
            examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
          })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        oauth_application_id: z
          .int()
          .meta({ description: 'OAuthアプリケーションID', examples: [12] })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getAppstoreV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: z.object({
    scriptTagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    script_tag: z
      .strictObject({
        account_id: z
          .string()
          .meta({ description: 'アカウントID', examples: ['PA12345678'] })
          .exactOptional(),
        display_scope: z
          .enum(['shop', 'thanks_page'])
          .meta({
            description:
              'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'スクリプトタグID', examples: [1342332] })
          .exactOptional(),
        integrity: z
          .string()
          .meta({
            description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
            examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
          })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        oauth_application_id: z
          .int()
          .meta({ description: 'OAuthアプリケーションID', examples: [12] })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putAppstoreV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: z.object({
    scriptTagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    script_tag: z
      .object({
        display_scope: z
          .enum(['shop', 'thanks_page'])
          .meta({
            description:
              'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        integrity: z
          .string()
          .meta({
            description:
              'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
            examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
          })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    script_tag: z
      .strictObject({
        account_id: z
          .string()
          .meta({ description: 'アカウントID', examples: ['PA12345678'] })
          .exactOptional(),
        display_scope: z
          .enum(['shop', 'thanks_page'])
          .meta({
            description:
              'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'スクリプトタグID', examples: [1342332] })
          .exactOptional(),
        integrity: z
          .string()
          .meta({
            description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
            examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
          })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        oauth_application_id: z
          .int()
          .meta({ description: 'OAuthアプリケーションID', examples: [12] })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteAppstoreV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: z.object({
    scriptTagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getV1InlineScriptTagsJsonHandler = defineHandler({
  response: z.object({
    inline_script_tags: z
      .array(
        z.strictObject({
          account_id: z
            .string()
            .meta({ description: 'アカウントID', examples: ['PA04511366'] })
            .exactOptional(),
          display_scope: z
            .enum(['all', 'thanks_page', 'cart'])
            .meta({
              description:
                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              examples: ['shop'],
            })
            .exactOptional(),
          id: z
            .int()
            .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
            .exactOptional(),
          make_date: z
            .int()
            .meta({ description: '作成日時', examples: [1465784944] })
            .exactOptional(),
          oauth_application_id: z
            .int()
            .meta({ description: 'アプリID', examples: [8102] })
            .exactOptional(),
          script: z
            .string()
            .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
            .exactOptional(),
          trigger_event: z
            .literal('object_builded')
            .meta({
              description:
                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
              examples: ['object_builded'],
            })
            .exactOptional(),
          update_date: z
            .int()
            .meta({ description: '更新日時', examples: [1494496809] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postV1InlineScriptTagsJsonHandler = defineHandler({
  json: z.object({
    inline_script_tag: z
      .object({
        display_scope: z
          .enum(['all', 'thanks_page', 'cart'])
          .meta({
            description:
              'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        script: z
          .string()
          .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
          .exactOptional(),
        trigger_event: z
          .literal('object_builded')
          .meta({
            description:
              'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
            examples: ['object_builded'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    inline_script_tag: z
      .strictObject({
        account_id: z
          .string()
          .meta({ description: 'アカウントID', examples: ['PA04511366'] })
          .exactOptional(),
        display_scope: z
          .enum(['all', 'thanks_page', 'cart'])
          .meta({
            description:
              'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        oauth_application_id: z
          .int()
          .meta({ description: 'アプリID', examples: [8102] })
          .exactOptional(),
        script: z
          .string()
          .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
          .exactOptional(),
        trigger_event: z
          .literal('object_builded')
          .meta({
            description:
              'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
            examples: ['object_builded'],
          })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getV1InlineScriptTagsInlineScriptTagIdJsonHandler = defineHandler({
  param: z.object({
    inlineScriptTagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    inline_script_tag: z
      .strictObject({
        account_id: z
          .string()
          .meta({ description: 'アカウントID', examples: ['PA04511366'] })
          .exactOptional(),
        display_scope: z
          .enum(['all', 'thanks_page', 'cart'])
          .meta({
            description:
              'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        oauth_application_id: z
          .int()
          .meta({ description: 'アプリID', examples: [8102] })
          .exactOptional(),
        script: z
          .string()
          .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
          .exactOptional(),
        trigger_event: z
          .literal('object_builded')
          .meta({
            description:
              'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
            examples: ['object_builded'],
          })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putV1InlineScriptTagsInlineScriptTagIdJsonHandler = defineHandler({
  param: z.object({
    inlineScriptTagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    inline_script_tag: z
      .object({
        display_scope: z
          .enum(['all', 'thanks_page', 'cart'])
          .meta({
            description:
              'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        script: z
          .string()
          .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
          .exactOptional(),
        trigger_event: z
          .literal('object_builded')
          .meta({
            description:
              'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
            examples: ['object_builded'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    inline_script_tag: z
      .strictObject({
        account_id: z
          .string()
          .meta({ description: 'アカウントID', examples: ['PA04511366'] })
          .exactOptional(),
        display_scope: z
          .enum(['all', 'thanks_page', 'cart'])
          .meta({
            description:
              'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        oauth_application_id: z
          .int()
          .meta({ description: 'アプリID', examples: [8102] })
          .exactOptional(),
        script: z
          .string()
          .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
          .exactOptional(),
        trigger_event: z
          .literal('object_builded')
          .meta({
            description:
              'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
            examples: ['object_builded'],
          })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteV1InlineScriptTagsInlineScriptTagIdJsonHandler = defineHandler({
  param: z.object({
    inlineScriptTagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getV1ScriptTagsJsonHandler = defineHandler({
  response: z.object({
    script_tags: z
      .array(
        z.strictObject({
          display_scope: z
            .enum(['all', 'shop', 'thanks_page', 'cart'])
            .meta({
              description:
                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              examples: ['shop'],
            })
            .exactOptional(),
          id: z
            .int()
            .meta({ description: 'スクリプトタグID', examples: [1342332] })
            .exactOptional(),
          make_date: z
            .int()
            .meta({ description: '作成日時', examples: [1465784944] })
            .exactOptional(),
          src: z
            .string()
            .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
            .exactOptional(),
          update_date: z
            .int()
            .meta({ description: '更新日時', examples: [1494496809] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postV1ScriptTagsJsonHandler = defineHandler({
  json: z.object({
    script_tag: z
      .object({
        display_scope: z
          .enum(['all', 'shop', 'thanks_page', 'cart'])
          .meta({
            description:
              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    script_tag: z
      .strictObject({
        display_scope: z
          .enum(['all', 'shop', 'thanks_page', 'cart'])
          .meta({
            description:
              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'スクリプトタグID', examples: [1342332] })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: z.object({
    scriptTagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    script_tag: z
      .strictObject({
        display_scope: z
          .enum(['all', 'shop', 'thanks_page', 'cart'])
          .meta({
            description:
              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'スクリプトタグID', examples: [1342332] })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: z.object({
    scriptTagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    script_tag: z
      .object({
        display_scope: z
          .enum(['all', 'shop', 'thanks_page', 'cart'])
          .meta({
            description:
              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    script_tag: z
      .strictObject({
        display_scope: z
          .enum(['all', 'shop', 'thanks_page', 'cart'])
          .meta({
            description:
              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            examples: ['shop'],
          })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'スクリプトタグID', examples: [1342332] })
          .exactOptional(),
        make_date: z
          .int()
          .meta({ description: '作成日時', examples: [1465784944] })
          .exactOptional(),
        src: z
          .string()
          .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
          .exactOptional(),
        update_date: z
          .int()
          .meta({ description: '更新日時', examples: [1494496809] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: z.object({
    scriptTagId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})
