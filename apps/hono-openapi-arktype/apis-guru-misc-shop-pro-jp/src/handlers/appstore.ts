import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const appstoreHandler = new Hono()
  .post(
    '/appstore/v1/application_charges.json',
    describeRoute({
      description:
        '「アプリ内課金」はすでにインストール済みのアプリ上において、利用者が追加の買い切りによる課金によって新たなアプリ内の機能を提供される場合などに、利用者へ買い切りの課金分の請求を行うための課金形式です。\n\nこの課金はプラン課金の情報に紐付かないため、リクエストされたタイミングで課金データが作成されます。また、同一のアプリ内課金IDで同じ利用者へ複数回請求を行うことも可能です。\n\nただし、アプリの基本機能として提供しているサービスを利用した量やその頻度などに伴って毎月異なった額の請求を行うような課金については、プラン課金の「従量による課金」の機能を使って請求を行う必要があります。\n',
      operationId: 'postApplicationCharge',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'application_charge?': type({
                    'id?': type('string').describe('課金ID'),
                    'make_date?': type('number.integer').describe('作成日時'),
                    'point?': type('number.integer').describe('ポイント請求額(税抜)'),
                    'update_date?': type('number.integer').describe('更新日時'),
                    '+': 'reject',
                  }),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_application_charge'] }],
      summary: 'アプリ内課金データの作成',
      tags: ['application_charge'],
    }),
    validator(
      'json',
      type({
        'application_charge?': type({
          'application_charge_source_id?': type('string').describe('アプリ内課金ID'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appstore/v1/installation.json',
    describeRoute({
      description:
        'このAPIは OAuth のアクセストークンに紐付くアプリケーションをショップから削除します。\nこのAPIを利用した場合、ショップオーナーがアンインストールした場合と異なり、アンインストールフックは実行されません。\n代わりにアンインストールフックで通知される情報は、このAPIのレスポンスに含まれています。\n\nアンインストール時の注意点については、[アプリのアンインストール](https://app.shop-pro.jp/open_api#section/API/アプリのインストール)を参照して下さい。\n',
      operationId: 'deleteInstallation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'account_id?': type('string').describe(
                    'アンインストールしたショップオーナーのアカウントID',
                  ),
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
                }),
              ),
            },
          },
          description: 'アンインストール成功',
        },
      },
      security: [{ OAuth2: [] }],
      summary: 'アプリストアアプリのアンインストール',
      tags: ['uninstallation'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appstore/v1/recurring_application_charges/:recurringApplicationChargeId/usage_charges.json',
    describeRoute({
      description:
        'アプリ内で基本機能が利用された頻度に伴って毎月の請求が変動するようなアプリの場合は「従量課金」を使って利用者に変動分の請求を行うことができます。\n※無料お試し期間中のショップに対しては従量課金データを作成できません。\n',
      operationId: 'createUsageCharge',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "usage_charge": {\n    "id": "X20SHDG",\n    "point": 10,\n    "description": "2019-04-15 メール送信",\n    "make_date": 146579000,\n    "update_date": 1494497000\n  }\n}',
                },
              },
              schema: resolver(
                type({
                  'usage_charge?': type({
                    'description?': type('string').describe('従量課金発生理由'),
                    'id?': type('string').describe('従量課金ID'),
                    'make_date?': type('number.integer').describe('作成日時'),
                    'point?': type('number.integer').describe('ポイント請求額(税抜)'),
                    'update_date?': type('number.integer').describe('更新日時'),
                    '+': 'reject',
                  }),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_application_charge'] }],
      summary: '従量課金データの作成',
      tags: ['application_charge'],
    }),
    validator('param', type({ recurringApplicationChargeId: 'string' })),
    validator('header', type({ 'x-appstore-usage-charge-token?': 'string' })),
    validator(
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
  .get(
    '/appstore/v1/script_tags.json',
    describeRoute({
      description: '',
      operationId: 'getShopScriptTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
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
                      'oauth_application_id?':
                        type('number.integer').describe('OAuthアプリケーションID'),
                      'src?': type('string').describe('スクリプトURL'),
                      'update_date?': type('number.integer').describe('更新日時'),
                      '+': 'reject',
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['read_shop_script_tags'] }],
      summary: 'スクリプトタグの取得',
      tags: ['script'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appstore/v1/script_tags.json',
    describeRoute({
      description: '',
      operationId: 'createShopScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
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
                    'oauth_application_id?':
                      type('number.integer').describe('OAuthアプリケーションID'),
                    'src?': type('string').describe('スクリプトURL'),
                    'update_date?': type('number.integer').describe('更新日時'),
                    '+': 'reject',
                  }),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの作成',
      tags: ['script'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'getShopScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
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
                    'oauth_application_id?':
                      type('number.integer').describe('OAuthアプリケーションID'),
                    'src?': type('string').describe('スクリプトURL'),
                    'update_date?': type('number.integer').describe('更新日時'),
                    '+': 'reject',
                  }),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['read_shop_script_tags'] }],
      summary: 'スクリプトタグの取得',
      tags: ['script'],
    }),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'updateShopScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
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
                    'oauth_application_id?':
                      type('number.integer').describe('OAuthアプリケーションID'),
                    'src?': type('string').describe('スクリプトURL'),
                    'update_date?': type('number.integer').describe('更新日時'),
                    '+': 'reject',
                  }),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの更新',
      tags: ['script'],
    }),
    validator(
      'param',
      type({
        scriptTagId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      description: '',
      operationId: 'deleteScriptTag',
      responses: { '204': { description: 'No Content' } },
      security: [{ OAuth2: ['write_shop_script_tags'] }],
      summary: 'スクリプトタグの削除',
      tags: ['script'],
    }),
    validator(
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
