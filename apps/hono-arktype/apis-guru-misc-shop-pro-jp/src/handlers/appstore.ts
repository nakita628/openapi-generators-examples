import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appstoreHandler = new Hono()
  .post(
    '/appstore/v1/application_charges.json',
    sValidator(
      'json',
      type({
        'application_charge?': type({
          'application_charge_source_id?': type('string').describe('アプリ内課金ID'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/appstore/v1/installation.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/appstore/v1/recurring_application_charges/:recurringApplicationChargeId/usage_charges.json',
    sValidator('param', type({ recurringApplicationChargeId: 'string' })),
    sValidator('header', type({ 'x-appstore-usage-charge-token?': 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appstore/v1/script_tags.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/appstore/v1/script_tags.json',
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appstore/v1/script_tags/:scriptTagId.json',
    sValidator(
      'param',
      type({
        scriptTagId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appstore/v1/script_tags/:scriptTagId.json',
    sValidator(
      'param',
      type({
        scriptTagId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appstore/v1/script_tags/:scriptTagId.json',
    sValidator(
      'param',
      type({
        scriptTagId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
