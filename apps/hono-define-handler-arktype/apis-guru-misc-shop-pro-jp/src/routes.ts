import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApplicationChargeSchema = type({
  'id?': type('string').describe('課金ID'),
  'make_date?': type('number.integer').describe('作成日時'),
  'point?': type('number.integer').describe('ポイント請求額(税抜)'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type ApplicationCharge = typeof ApplicationChargeSchema.infer

export const CartScriptTagSchema = type({
  'account_id?': type('string').describe('アカウントID'),
  'id?': type('number.integer').describe('スクリプトタグID'),
  'integrity?': type('string').describe(
    'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
  ),
  'make_date?': type('number.integer').describe('作成日時'),
  'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
  'src?': type('string').describe('スクリプトURL'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type CartScriptTag = typeof CartScriptTagSchema.infer

export const InlineScriptTagSchema = type({
  'account_id?': type('string').describe('アカウントID'),
  'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
  ),
  'id?': type('number.integer').describe('インラインスクリプトタグID'),
  'make_date?': type('number.integer').describe('作成日時'),
  'oauth_application_id?': type('number.integer').describe('アプリID'),
  'script?': type('string').describe('インラインスクリプト'),
  'trigger_event?': type("'object_builded'").describe(
    'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
  ),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type InlineScriptTag = typeof InlineScriptTagSchema.infer

export const ScriptTagSchema = type({
  'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
  ),
  'id?': type('number.integer').describe('スクリプトタグID'),
  'make_date?': type('number.integer').describe('作成日時'),
  'src?': type('string').describe('スクリプトURL'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type ScriptTag = typeof ScriptTagSchema.infer

export const ShopScriptTagSchema = type({
  'account_id?': type('string').describe('アカウントID'),
  'display_scope?': type("'shop' | 'thanks_page'").describe(
    'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
  ),
  'id?': type('number.integer').describe('スクリプトタグID'),
  'integrity?': type('string').describe(
    'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
  ),
  'make_date?': type('number.integer').describe('作成日時'),
  'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
  'src?': type('string').describe('スクリプトURL'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type ShopScriptTag = typeof ShopScriptTagSchema.infer

export const UsageChargeSchema = type({
  'description?': type('string').describe('従量課金発生理由'),
  'id?': type('string').describe('従量課金ID'),
  'make_date?': type('number.integer').describe('作成日時'),
  'point?': type('number.integer').describe('ポイント請求額(税抜)'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type UsageCharge = typeof UsageChargeSchema.infer

export const InlineScriptTagIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const RecurringApplicationChargeIdParamsSchema = type('string')
export const ScriptTagIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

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
      schema: type({
        'script_tag?': type({
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'src?': type('string').describe('スクリプトURL'),
        }),
      }),
    },
  },
  description: '作成するスクリプトタグの情報',
}
export const CreateShopScriptTagScriptTagRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'script_tag?': type({
          'display_scope?': type("'shop' | 'thanks_page'").describe(
            'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
          ),
          'integrity?': type('string').describe(
            'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
          ),
          'src?': type('string').describe('スクリプトURL'),
        }),
      }),
    },
  },
  description: '作成するスクリプトタグの情報',
}

export const postAppstoreV1ApplicationChargesJsonHandler = defineHandler({
  json: {
    '~standard': type({
      'application_charge?': type({
        'application_charge_source_id?': type('string').describe('アプリ内課金ID'),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'application_charge?': type({
        'id?': type('string').describe('課金ID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'point?': type('number.integer').describe('ポイント請求額(税抜)'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const deleteAppstoreV1InstallationJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'account_id?': type('string').describe('アンインストールしたショップオーナーのアカウントID'),
      'application_charge_source_id?': type('string').describe('プラン課金ID'),
      'recurring_application_charge_id?': type('string').describe(
        '（買い切り以外の課金の場合）課金契約ID',
      ),
      'uninstalled_at?': type('number.integer').describe('アンインストール日時'),
      'usage_charge?': type({
        'api_token?': type('string').describe(
          'アンインストール後に従量課金APIを利用いただくために必要な情報',
        ),
        'closing_on?': type('number.integer').describe('ポイント締め日'),
      }).describe('（従量課金の場合）従量課金アンインストール情報'),
    })['~standard'],
  },
})

export const postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonHandler =
  defineHandler({
    param: { '~standard': type({ recurringApplicationChargeId: 'string' })['~standard'] },
    header: { '~standard': type({ 'x-appstore-usage-charge-token?': 'string' })['~standard'] },
    json: {
      '~standard': type({
        'usage_charge?': type({
          description: type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              '従量課金の発生理由。使用可能文字は ASCII, JIS X 0208, JIS X 0201, JIS X 0212に限ります。（[デベロッパー](https://developer.shop-pro.jp) ページに掲載される各アプリの「従量課金」一覧で登録内容を確認できます。カラーミーショップ側がこのパラメータを参照して課金の内容を確認することがあります。）',
            ),
          point: type('number.integer').describe(
            'ポイント数（税抜）。100 円以上 100 万円以下が指定可能。このポイントに消費税を加算してショップオーナーに請求します。',
          ),
        }),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'usage_charge?': type({
          'description?': type('string').describe('従量課金発生理由'),
          'id?': type('string').describe('従量課金ID'),
          'make_date?': type('number.integer').describe('作成日時'),
          'point?': type('number.integer').describe('ポイント請求額(税抜)'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      })['~standard'],
    },
  })

export const getAppstoreV1ScriptTagsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'script_tags?': type(
        type({
          'account_id?': type('string').describe('アカウントID'),
          'display_scope?': type("'shop' | 'thanks_page'").describe(
            'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
          ),
          'id?': type('number.integer').describe('スクリプトタグID'),
          'integrity?': type('string').describe(
            'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
          ),
          'make_date?': type('number.integer').describe('作成日時'),
          'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
          'src?': type('string').describe('スクリプトURL'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postAppstoreV1ScriptTagsJsonHandler = defineHandler({
  json: {
    '~standard': type({
      'script_tag?': type({
        'display_scope?': type("'shop' | 'thanks_page'").describe(
          'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
        ),
        'integrity?': type('string').describe(
          'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
        ),
        'src?': type('string').describe('スクリプトURL'),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'script_tag?': type({
        'account_id?': type('string').describe('アカウントID'),
        'display_scope?': type("'shop' | 'thanks_page'").describe(
          'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
        ),
        'id?': type('number.integer').describe('スクリプトタグID'),
        'integrity?': type('string').describe(
          'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
        ),
        'make_date?': type('number.integer').describe('作成日時'),
        'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
        'src?': type('string').describe('スクリプトURL'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const getAppstoreV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      scriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'script_tag?': type({
        'account_id?': type('string').describe('アカウントID'),
        'display_scope?': type("'shop' | 'thanks_page'").describe(
          'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
        ),
        'id?': type('number.integer').describe('スクリプトタグID'),
        'integrity?': type('string').describe(
          'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
        ),
        'make_date?': type('number.integer').describe('作成日時'),
        'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
        'src?': type('string').describe('スクリプトURL'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const putAppstoreV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      scriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'script_tag?': type({
        'display_scope?': type("'shop' | 'thanks_page'").describe(
          'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
        ),
        'integrity?': type('string').describe(
          'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
        ),
        'src?': type('string').describe('スクリプトURL'),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'script_tag?': type({
        'account_id?': type('string').describe('アカウントID'),
        'display_scope?': type("'shop' | 'thanks_page'").describe(
          'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
        ),
        'id?': type('number.integer').describe('スクリプトタグID'),
        'integrity?': type('string').describe(
          'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
        ),
        'make_date?': type('number.integer').describe('作成日時'),
        'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
        'src?': type('string').describe('スクリプトURL'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const deleteAppstoreV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      scriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getV1InlineScriptTagsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'inline_script_tags?': type(
        type({
          'account_id?': type('string').describe('アカウントID'),
          'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'id?': type('number.integer').describe('インラインスクリプトタグID'),
          'make_date?': type('number.integer').describe('作成日時'),
          'oauth_application_id?': type('number.integer').describe('アプリID'),
          'script?': type('string').describe('インラインスクリプト'),
          'trigger_event?': type("'object_builded'").describe(
            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
          ),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postV1InlineScriptTagsJsonHandler = defineHandler({
  json: {
    '~standard': type({
      'inline_script_tag?': type({
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'inline_script_tag?': type({
        'account_id?': type('string').describe('アカウントID'),
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('インラインスクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'oauth_application_id?': type('number.integer').describe('アプリID'),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const getV1InlineScriptTagsInlineScriptTagIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      inlineScriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'inline_script_tag?': type({
        'account_id?': type('string').describe('アカウントID'),
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('インラインスクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'oauth_application_id?': type('number.integer').describe('アプリID'),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const putV1InlineScriptTagsInlineScriptTagIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      inlineScriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'inline_script_tag?': type({
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'inline_script_tag?': type({
        'account_id?': type('string').describe('アカウントID'),
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('インラインスクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'oauth_application_id?': type('number.integer').describe('アプリID'),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const deleteV1InlineScriptTagsInlineScriptTagIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      inlineScriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getV1ScriptTagsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'script_tags?': type(
        type({
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'id?': type('number.integer').describe('スクリプトタグID'),
          'make_date?': type('number.integer').describe('作成日時'),
          'src?': type('string').describe('スクリプトURL'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postV1ScriptTagsJsonHandler = defineHandler({
  json: {
    '~standard': type({
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'src?': type('string').describe('スクリプトURL'),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('スクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'src?': type('string').describe('スクリプトURL'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const getV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      scriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('スクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'src?': type('string').describe('スクリプトURL'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const putV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      scriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'src?': type('string').describe('スクリプトURL'),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('スクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'src?': type('string').describe('スクリプトURL'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
    })['~standard'],
  },
})

export const deleteV1ScriptTagsScriptTagIdJsonHandler = defineHandler({
  param: {
    '~standard': type({
      scriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})
