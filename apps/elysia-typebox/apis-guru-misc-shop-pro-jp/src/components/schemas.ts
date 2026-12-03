import { t } from 'elysia'

export const ApplicationChargeSchema = t.Object(
  {
    id: t.Optional(t.String({ example: 'T21SUDG', description: '課金ID' })),
    make_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
    ),
    point: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 500, description: 'ポイント請求額(税抜)' }),
    ),
    update_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
    ),
  },
  { additionalProperties: false },
)

export const CartScriptTagSchema = t.Object(
  {
    account_id: t.Optional(t.String({ example: 'PA12345678', description: 'アカウントID' })),
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1342332, description: 'スクリプトタグID' }),
    ),
    integrity: t.Optional(
      t.String({
        example: 'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
        description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
      }),
    ),
    make_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
    ),
    oauth_application_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 12, description: 'OAuthアプリケーションID' }),
    ),
    src: t.Optional(
      t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
    ),
    update_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
    ),
  },
  { additionalProperties: false },
)

export const InlineScriptTagSchema = t.Object(
  {
    account_id: t.Optional(t.String({ example: 'PA04511366', description: 'アカウントID' })),
    display_scope: t.Optional(
      t.UnionEnum(['all', 'thanks_page', 'cart'], {
        example: 'shop',
        description:
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1342332,
        description: 'インラインスクリプトタグID',
      }),
    ),
    make_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
    ),
    oauth_application_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 8102, description: 'アプリID' }),
    ),
    script: t.Optional(
      t.String({ example: 'console.log("aaaaa")', description: 'インラインスクリプト' }),
    ),
    trigger_event: t.Optional(
      t.Literal('object_builded', {
        example: 'object_builded',
        description:
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
      }),
    ),
    update_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
    ),
  },
  { additionalProperties: false },
)

export const ScriptTagSchema = t.Object(
  {
    display_scope: t.Optional(
      t.UnionEnum(['all', 'shop', 'thanks_page', 'cart'], {
        example: 'shop',
        description:
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1342332, description: 'スクリプトタグID' }),
    ),
    make_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
    ),
    src: t.Optional(
      t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
    ),
    update_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
    ),
  },
  { additionalProperties: false },
)

export const ShopScriptTagSchema = t.Object(
  {
    account_id: t.Optional(t.String({ example: 'PA12345678', description: 'アカウントID' })),
    display_scope: t.Optional(
      t.UnionEnum(['shop', 'thanks_page'], {
        example: 'shop',
        description:
          'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1342332, description: 'スクリプトタグID' }),
    ),
    integrity: t.Optional(
      t.String({
        example: 'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
        description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
      }),
    ),
    make_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
    ),
    oauth_application_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 12, description: 'OAuthアプリケーションID' }),
    ),
    src: t.Optional(
      t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
    ),
    update_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
    ),
  },
  { additionalProperties: false },
)

export const UsageChargeSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: '2019/4 メール送信分', description: '従量課金発生理由' }),
    ),
    id: t.Optional(t.String({ example: 'X20SHDG', description: '従量課金ID' })),
    make_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
    ),
    point: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 100, description: 'ポイント請求額(税抜)' }),
    ),
    update_date: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
    ),
  },
  { additionalProperties: false },
)
