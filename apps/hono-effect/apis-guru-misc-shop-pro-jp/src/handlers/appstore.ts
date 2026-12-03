import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const appstoreHandler = new Hono()
  .post(
    '/appstore/v1/application_charges.json',
    sValidator(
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
  .delete('/appstore/v1/installation.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/appstore/v1/recurring_application_charges/:recurringApplicationChargeId/usage_charges.json',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ recurringApplicationChargeId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-appstore-usage-charge-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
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
  .get('/appstore/v1/script_tags.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/appstore/v1/script_tags.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
