import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const appstoreRouter = t.router({
  postAppstoreV1ApplicationChargesJson: t.procedure
    .input(
      type({
        'application_charge?': type({
          'application_charge_source_id?': type('string').describe('アプリ内課金ID'),
        }),
      }),
    )
    .output(
      type({
        'application_charge?': type({
          'id?': type('string').describe('課金ID'),
          'make_date?': type('number.integer').describe('作成日時'),
          'point?': type('number.integer').describe('ポイント請求額(税抜)'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppstoreV1InstallationJson: t.procedure
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson: t.procedure
    .input(
      type({
        recurringApplicationChargeId: 'string',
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppstoreV1ScriptTagsJson: t.procedure
    .output(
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
            'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
            'src?': type('string').describe('スクリプトURL'),
            'update_date?': type('number.integer').describe('更新日時'),
            '+': 'reject',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppstoreV1ScriptTagsJson: t.procedure
    .input(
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
    )
    .output(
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
          'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
          'src?': type('string').describe('スクリプトURL'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(type({ scriptTagId: 'number.integer' }))
    .output(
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
          'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
          'src?': type('string').describe('スクリプトURL'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      type({
        scriptTagId: 'number.integer',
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
    )
    .output(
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
          'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
          'src?': type('string').describe('スクリプトURL'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(type({ scriptTagId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
