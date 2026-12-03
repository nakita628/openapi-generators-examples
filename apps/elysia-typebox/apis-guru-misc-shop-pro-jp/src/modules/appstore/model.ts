import { t, type UnwrapSchema } from 'elysia'

export const AppstoreModel = {
  postApplicationChargeBody: t.Object({
    application_charge: t.Optional(
      t.Object({
        application_charge_source_id: t.Optional(
          t.String({ example: '5S1DAG', description: 'アプリ内課金ID' }),
        ),
      }),
    ),
  }),
  postApplicationChargeResponse201: t.Object({
    application_charge: t.Optional(
      t.Object(
        {
          id: t.Optional(t.String({ example: 'T21SUDG', description: '課金ID' })),
          make_date: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
          ),
          point: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 500,
              description: 'ポイント請求額(税抜)',
            }),
          ),
          update_date: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  }),
  deleteInstallationResponse200: t.Object({
    account_id: t.Optional(
      t.String({
        example: 'PA00000000',
        description: 'アンインストールしたショップオーナーのアカウントID',
      }),
    ),
    application_charge_source_id: t.Optional(
      t.String({ example: '5S1DAG', description: 'プラン課金ID' }),
    ),
    recurring_application_charge_id: t.Optional(
      t.String({ example: 'F3WQ1S', description: '（買い切り以外の課金の場合）課金契約ID' }),
    ),
    uninstalled_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1569920014,
        description: 'アンインストール日時',
      }),
    ),
    usage_charge: t.Optional(
      t.Object(
        {
          api_token: t.Optional(
            t.String({
              example: 'token',
              description: 'アンインストール後に従量課金APIを利用いただくために必要な情報',
            }),
          ),
          closing_on: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1572598664,
              description: 'ポイント締め日',
            }),
          ),
        },
        { description: '（従量課金の場合）従量課金アンインストール情報' },
      ),
    ),
  }),
  createUsageChargeParams: t.Object({ recurringApplicationChargeId: t.String() }),
  createUsageChargeHeaders: t.Object({ 'x-appstore-usage-charge-token': t.Optional(t.String()) }),
  createUsageChargeBody: t.Object({
    usage_charge: t.Optional(
      t.Object({
        description: t.String({
          maxLength: 50,
          example: '2019/4 メール送信分',
          description:
            '従量課金の発生理由。使用可能文字は ASCII, JIS X 0208, JIS X 0201, JIS X 0212に限ります。（[デベロッパー](https://developer.shop-pro.jp) ページに掲載される各アプリの「従量課金」一覧で登録内容を確認できます。カラーミーショップ側がこのパラメータを参照して課金の内容を確認することがあります。）',
        }),
        point: t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description:
            'ポイント数（税抜）。100 円以上 100 万円以下が指定可能。このポイントに消費税を加算してショップオーナーに請求します。',
        }),
      }),
    ),
  }),
  createUsageChargeResponse201: t.Object({
    usage_charge: t.Optional(
      t.Object(
        {
          description: t.Optional(
            t.String({ example: '2019/4 メール送信分', description: '従量課金発生理由' }),
          ),
          id: t.Optional(t.String({ example: 'X20SHDG', description: '従量課金ID' })),
          make_date: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1465784944, description: '作成日時' }),
          ),
          point: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 100,
              description: 'ポイント請求額(税抜)',
            }),
          ),
          update_date: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  }),
  getShopScriptTagsResponse200: t.Object({
    script_tags: t.Optional(
      t.Array(
        t.Object(
          {
            account_id: t.Optional(
              t.String({ example: 'PA12345678', description: 'アカウントID' }),
            ),
            display_scope: t.Optional(
              t.UnionEnum(['shop', 'thanks_page'], {
                example: 'shop',
                description:
                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                default: undefined,
              }),
            ),
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1342332,
                description: 'スクリプトタグID',
              }),
            ),
            integrity: t.Optional(
              t.String({
                example: 'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
              }),
            ),
            make_date: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1465784944,
                description: '作成日時',
              }),
            ),
            oauth_application_id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 12,
                description: 'OAuthアプリケーションID',
              }),
            ),
            src: t.Optional(
              t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
            ),
            update_date: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1494496809,
                description: '更新日時',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  }),
  createShopScriptTagBody: t.Object({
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
  }),
  createShopScriptTagResponse200: t.Object({
    script_tag: t.Optional(
      t.Object(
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
            t.Integer({
              maximum: 9007199254740991,
              example: 1342332,
              description: 'スクリプトタグID',
            }),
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
            t.Integer({
              maximum: 9007199254740991,
              example: 12,
              description: 'OAuthアプリケーションID',
            }),
          ),
          src: t.Optional(
            t.String({ example: 'https://example.com/example.js', description: 'スクリプトURL' }),
          ),
          update_date: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1494496809, description: '更新日時' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  }),
} as const

export type AppstoreModel = {
  [k in keyof typeof AppstoreModel]: UnwrapSchema<(typeof AppstoreModel)[k]>
}
