import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const appstoreHandler = new Hono()
  .post(
    '/appstore/v1/application_charges.json',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/appstore/v1/installation.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/appstore/v1/recurring_application_charges/:recurringApplicationChargeId/usage_charges.json',
    tbValidator('param', Type.Object({ recurringApplicationChargeId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-appstore-usage-charge-token': Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appstore/v1/script_tags.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/appstore/v1/script_tags.json',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appstore/v1/script_tags/:scriptTagId.json',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appstore/v1/script_tags/:scriptTagId.json',
    tbValidator(
      'param',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appstore/v1/script_tags/:scriptTagId.json',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
