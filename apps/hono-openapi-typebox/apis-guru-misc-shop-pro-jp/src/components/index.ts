import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const ApplicationChargeSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: '課金ID', examples: ['T21SUDG'] })),
    make_date: Type.Optional(Type.Integer({ description: '作成日時', examples: [1465784944] })),
    point: Type.Optional(Type.Integer({ description: 'ポイント請求額(税抜)', examples: [500] })),
    update_date: Type.Optional(Type.Integer({ description: '更新日時', examples: [1494496809] })),
  },
  { ref: 'ApplicationCharge', additionalProperties: false },
)

export type ApplicationCharge = Static<typeof ApplicationChargeSchema>

export const CartScriptTagSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({ description: 'アカウントID', examples: ['PA12345678'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'スクリプトタグID', examples: [1342332] })),
    integrity: Type.Optional(
      Type.String({
        description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
        examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
      }),
    ),
    make_date: Type.Optional(Type.Integer({ description: '作成日時', examples: [1465784944] })),
    oauth_application_id: Type.Optional(
      Type.Integer({ description: 'OAuthアプリケーションID', examples: [12] }),
    ),
    src: Type.Optional(
      Type.String({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] }),
    ),
    update_date: Type.Optional(Type.Integer({ description: '更新日時', examples: [1494496809] })),
  },
  { ref: 'CartScriptTag', additionalProperties: false },
)

export type CartScriptTag = Static<typeof CartScriptTagSchema>

export const InlineScriptTagSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({ description: 'アカウントID', examples: ['PA04511366'] }),
    ),
    display_scope: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('thanks_page'), Type.Literal('cart')], {
        description:
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        examples: ['shop'],
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'インラインスクリプトタグID', examples: [1342332] }),
    ),
    make_date: Type.Optional(Type.Integer({ description: '作成日時', examples: [1465784944] })),
    oauth_application_id: Type.Optional(
      Type.Integer({ description: 'アプリID', examples: [8102] }),
    ),
    script: Type.Optional(
      Type.String({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] }),
    ),
    trigger_event: Type.Optional(
      Type.Literal('object_builded', {
        description:
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        examples: ['object_builded'],
      }),
    ),
    update_date: Type.Optional(Type.Integer({ description: '更新日時', examples: [1494496809] })),
  },
  { ref: 'InlineScriptTag', additionalProperties: false },
)

export type InlineScriptTag = Static<typeof InlineScriptTagSchema>

export const ScriptTagSchema = Type.Object(
  {
    display_scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('all'),
          Type.Literal('shop'),
          Type.Literal('thanks_page'),
          Type.Literal('cart'),
        ],
        {
          description:
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          examples: ['shop'],
        },
      ),
    ),
    id: Type.Optional(Type.Integer({ description: 'スクリプトタグID', examples: [1342332] })),
    make_date: Type.Optional(Type.Integer({ description: '作成日時', examples: [1465784944] })),
    src: Type.Optional(
      Type.String({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] }),
    ),
    update_date: Type.Optional(Type.Integer({ description: '更新日時', examples: [1494496809] })),
  },
  { ref: 'ScriptTag', additionalProperties: false },
)

export type ScriptTag = Static<typeof ScriptTagSchema>

export const ShopScriptTagSchema = Type.Object(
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
    id: Type.Optional(Type.Integer({ description: 'スクリプトタグID', examples: [1342332] })),
    integrity: Type.Optional(
      Type.String({
        description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
        examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
      }),
    ),
    make_date: Type.Optional(Type.Integer({ description: '作成日時', examples: [1465784944] })),
    oauth_application_id: Type.Optional(
      Type.Integer({ description: 'OAuthアプリケーションID', examples: [12] }),
    ),
    src: Type.Optional(
      Type.String({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] }),
    ),
    update_date: Type.Optional(Type.Integer({ description: '更新日時', examples: [1494496809] })),
  },
  { ref: 'ShopScriptTag', additionalProperties: false },
)

export type ShopScriptTag = Static<typeof ShopScriptTagSchema>

export const UsageChargeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: '従量課金発生理由', examples: ['2019/4 メール送信分'] }),
    ),
    id: Type.Optional(Type.String({ description: '従量課金ID', examples: ['X20SHDG'] })),
    make_date: Type.Optional(Type.Integer({ description: '作成日時', examples: [1465784944] })),
    point: Type.Optional(Type.Integer({ description: 'ポイント請求額(税抜)', examples: [100] })),
    update_date: Type.Optional(Type.Integer({ description: '更新日時', examples: [1494496809] })),
  },
  { ref: 'UsageCharge', additionalProperties: false },
)

export type UsageCharge = Static<typeof UsageChargeSchema>

export const InlineScriptTagIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const RecurringApplicationChargeIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScriptTagIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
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
        toStandardSchemaV1(
          Type.Object({
            script_tag: Type.Optional(
              Type.Object({
                display_scope: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('all'),
                      Type.Literal('shop'),
                      Type.Literal('thanks_page'),
                      Type.Literal('cart'),
                    ],
                    {
                      description:
                        'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                      examples: ['shop'],
                    },
                  ),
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
    },
  },
  description: '作成するスクリプトタグの情報',
}
export const CreateShopScriptTagScriptTagRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
    },
  },
  description: '作成するスクリプトタグの情報',
}
