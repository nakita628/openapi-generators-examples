import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1InlineScriptTagsJson: t.procedure
    .output(
      type({
        'inline_script_tags?': type(
          type({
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
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InlineScriptTagsJson: t.procedure
    .input(
      type({
        'inline_script_tag?': type({
          'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'script?': type('string').describe('インラインスクリプト'),
          'trigger_event?': type("'object_builded'").describe(
            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
          ),
        }),
      }),
    )
    .output(
      type({
        'inline_script_tag?': type({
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
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(type({ inlineScriptTagId: 'number.integer' }))
    .output(
      type({
        'inline_script_tag?': type({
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
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(
      type({
        inlineScriptTagId: 'number.integer',
        'inline_script_tag?': type({
          'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'script?': type('string').describe('インラインスクリプト'),
          'trigger_event?': type("'object_builded'").describe(
            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
          ),
        }),
      }),
    )
    .output(
      type({
        'inline_script_tag?': type({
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
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(type({ inlineScriptTagId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScriptTagsJson: t.procedure
    .output(
      type({
        'script_tags?': type(
          type({
            'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
            ),
            'id?': type('number.integer').describe('スクリプトタグID'),
            'make_date?': type('number.integer').describe('作成日時'),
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
  postV1ScriptTagsJson: t.procedure
    .input(
      type({
        'script_tag?': type({
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'src?': type('string').describe('スクリプトURL'),
        }),
      }),
    )
    .output(
      type({
        'script_tag?': type({
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'id?': type('number.integer').describe('スクリプトタグID'),
          'make_date?': type('number.integer').describe('作成日時'),
          'src?': type('string').describe('スクリプトURL'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScriptTagsScriptTagIdJson: t.procedure
    .input(type({ scriptTagId: 'number.integer' }))
    .output(
      type({
        'script_tag?': type({
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'id?': type('number.integer').describe('スクリプトタグID'),
          'make_date?': type('number.integer').describe('作成日時'),
          'src?': type('string').describe('スクリプトURL'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      type({
        scriptTagId: 'number.integer',
        'script_tag?': type({
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'src?': type('string').describe('スクリプトURL'),
        }),
      }),
    )
    .output(
      type({
        'script_tag?': type({
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'id?': type('number.integer').describe('スクリプトタグID'),
          'make_date?': type('number.integer').describe('作成日時'),
          'src?': type('string').describe('スクリプトURL'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ScriptTagsScriptTagIdJson: t.procedure
    .input(type({ scriptTagId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
