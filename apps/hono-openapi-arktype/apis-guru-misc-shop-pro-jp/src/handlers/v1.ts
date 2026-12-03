import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/inline_script_tags.json',
    describeRoute({
      description: '',
      operationId: 'getInlineScriptTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['read_inline_script_tags'] }],
      summary: 'インラインスクリプトタグの取得',
      tags: ['inline_script'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/inline_script_tags.json',
    describeRoute({
      description: '',
      operationId: 'createInlineScriptTag',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_inline_script_tags'] }],
      summary: 'インラインスクリプトタグの登録',
      tags: ['inline_script'],
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'getInlineScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['read_inline_script_tags'] }],
      summary: 'インラインスクリプトタグの取得',
      tags: ['inline_script'],
    }),
    validator(
      'param',
      type({
        inlineScriptTagId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'updateInlineScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_inline_script_tags'] }],
      summary: 'インラインスクリプトタグの更新',
      tags: ['inline_script'],
    }),
    validator(
      'param',
      type({
        inlineScriptTagId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'deleteInlineScriptTag',
      responses: { '204': { description: 'No Content' } },
      security: [{ OAuth2: ['write_inline_script_tags'] }],
      summary: 'インラインスクリプトタグの削除',
      tags: ['inline_script'],
    }),
    validator(
      'param',
      type({
        inlineScriptTagId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/script_tags.json',
    describeRoute({
      description: '',
      operationId: 'getScriptTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['read_script_tags'] }],
      summary: 'スクリプトタグの取得',
      tags: ['script(deprecated)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/script_tags.json',
    describeRoute({
      description: '',
      operationId: 'createScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_script_tags'] }],
      summary: 'スクリプトタグの作成',
      tags: ['script(deprecated)'],
    }),
    validator(
      'json',
      type({
        'script_tag?': type({
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'src?': type('string').describe('スクリプトURL'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/script_tags/:scriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'getScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['read_script_tags'] }],
      summary: 'スクリプトタグの取得',
      tags: ['script(deprecated)'],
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
    '/v1/script_tags/:scriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'updateScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
          description: '',
        },
      },
      security: [{ OAuth2: ['write_script_tags'] }],
      summary: 'スクリプトタグの更新',
      tags: ['script(deprecated)'],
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
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'src?': type('string').describe('スクリプトURL'),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/script_tags/:scriptTagId.json',
    describeRoute({
      description: '',
      responses: { '204': { description: 'No Content' } },
      security: [{ OAuth2: ['write_script_tags'] }],
      summary: 'スクリプトタグの削除',
      tags: ['script(deprecated)'],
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
