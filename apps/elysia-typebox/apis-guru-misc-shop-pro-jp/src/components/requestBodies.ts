import { t } from 'elysia'

export const CreateScriptTagScriptTagRequestBodySchema = t.Object({
  script_tag: t.Optional(
    t.Object({
      display_scope: t.Optional(
        t.UnionEnum(['all', 'shop', 'thanks_page', 'cart'], {
          example: 'shop',
          description:
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          default: undefined,
        }),
      ),
      src: t.Optional(
        t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
      ),
    }),
  ),
})

export const CreateShopScriptTagScriptTagRequestBodySchema = t.Object({
  script_tag: t.Optional(
    t.Object({
      display_scope: t.Optional(
        t.UnionEnum(['shop', 'thanks_page'], {
          example: 'shop',
          description:
            'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
          default: undefined,
        }),
      ),
      integrity: t.Optional(
        t.String({
          example: 'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
          description:
            'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
        }),
      ),
      src: t.Optional(
        t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
      ),
    }),
  ),
})
