import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ApplicationChargeSchema = type({
  'id?': type('string').describe('課金ID'),
  'make_date?': type('number.integer').describe('作成日時'),
  'point?': type('number.integer').describe('ポイント請求額(税抜)'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
}).configure({ ref: 'ApplicationCharge' })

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
}).configure({ ref: 'CartScriptTag' })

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
}).configure({ ref: 'InlineScriptTag' })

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
}).configure({ ref: 'ScriptTag' })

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
}).configure({ ref: 'ShopScriptTag' })

export type ShopScriptTag = typeof ShopScriptTagSchema.infer

export const UsageChargeSchema = type({
  'description?': type('string').describe('従量課金発生理由'),
  'id?': type('string').describe('従量課金ID'),
  'make_date?': type('number.integer').describe('作成日時'),
  'point?': type('number.integer').describe('ポイント請求額(税抜)'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
}).configure({ ref: 'UsageCharge' })

export type UsageCharge = typeof UsageChargeSchema.infer

export const InlineScriptTagIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const RecurringApplicationChargeIdParamsSchema = resolver(type('string'))
export const ScriptTagIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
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
      schema: resolver(
        type({
          'script_tag?': type({
            'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            ),
            'src?': type('string').describe('スクリプトURL'),
          }),
        }),
      ),
    },
  },
  description: '作成するスクリプトタグの情報',
}
export const CreateShopScriptTagScriptTagRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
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
      ),
    },
  },
  description: '作成するスクリプトタグの情報',
}
