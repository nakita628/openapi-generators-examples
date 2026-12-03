import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    inline_script_tags: v.array(
                      v.partial(
                        v.strictObject({
                          account_id: v.pipe(
                            v.string(),
                            v.description('アカウントID'),
                            v.metadata({ examples: ['PA04511366'] }),
                          ),
                          display_scope: v.pipe(
                            v.picklist(['all', 'thanks_page', 'cart']),
                            v.description(
                              'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                            ),
                            v.metadata({ examples: ['shop'] }),
                          ),
                          id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('インラインスクリプトタグID'),
                            v.metadata({ examples: [1342332] }),
                          ),
                          make_date: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('作成日時'),
                            v.metadata({ examples: [1465784944] }),
                          ),
                          oauth_application_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('アプリID'),
                            v.metadata({ examples: [8102] }),
                          ),
                          script: v.pipe(
                            v.string(),
                            v.description('インラインスクリプト'),
                            v.metadata({ examples: ['console.log("aaaaa")'] }),
                          ),
                          trigger_event: v.pipe(
                            v.literal('object_builded'),
                            v.description(
                              'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                            ),
                            v.metadata({ examples: ['object_builded'] }),
                          ),
                          update_date: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('更新日時'),
                            v.metadata({ examples: [1494496809] }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
                v.partial(
                  v.object({
                    inline_script_tag: v.partial(
                      v.strictObject({
                        account_id: v.pipe(
                          v.string(),
                          v.description('アカウントID'),
                          v.metadata({ examples: ['PA04511366'] }),
                        ),
                        display_scope: v.pipe(
                          v.picklist(['all', 'thanks_page', 'cart']),
                          v.description(
                            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          ),
                          v.metadata({ examples: ['shop'] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('インラインスクリプトタグID'),
                          v.metadata({ examples: [1342332] }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        oauth_application_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('アプリID'),
                          v.metadata({ examples: [8102] }),
                        ),
                        script: v.pipe(
                          v.string(),
                          v.description('インラインスクリプト'),
                          v.metadata({ examples: ['console.log("aaaaa")'] }),
                        ),
                        trigger_event: v.pipe(
                          v.literal('object_builded'),
                          v.description(
                            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                          ),
                          v.metadata({ examples: ['object_builded'] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      v.partial(
        v.object({
          inline_script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['all', 'thanks_page', 'cart']),
                v.description(
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              script: v.pipe(
                v.string(),
                v.description('インラインスクリプト'),
                v.metadata({ examples: ['console.log("aaaaa")'] }),
              ),
              trigger_event: v.pipe(
                v.literal('object_builded'),
                v.description(
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                ),
                v.metadata({ examples: ['object_builded'] }),
              ),
            }),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    inline_script_tag: v.partial(
                      v.strictObject({
                        account_id: v.pipe(
                          v.string(),
                          v.description('アカウントID'),
                          v.metadata({ examples: ['PA04511366'] }),
                        ),
                        display_scope: v.pipe(
                          v.picklist(['all', 'thanks_page', 'cart']),
                          v.description(
                            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          ),
                          v.metadata({ examples: ['shop'] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('インラインスクリプトタグID'),
                          v.metadata({ examples: [1342332] }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        oauth_application_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('アプリID'),
                          v.metadata({ examples: [8102] }),
                        ),
                        script: v.pipe(
                          v.string(),
                          v.description('インラインスクリプト'),
                          v.metadata({ examples: ['console.log("aaaaa")'] }),
                        ),
                        trigger_event: v.pipe(
                          v.literal('object_builded'),
                          v.description(
                            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                          ),
                          v.metadata({ examples: ['object_builded'] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      v.object({
        inlineScriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.partial(
                  v.object({
                    inline_script_tag: v.partial(
                      v.strictObject({
                        account_id: v.pipe(
                          v.string(),
                          v.description('アカウントID'),
                          v.metadata({ examples: ['PA04511366'] }),
                        ),
                        display_scope: v.pipe(
                          v.picklist(['all', 'thanks_page', 'cart']),
                          v.description(
                            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          ),
                          v.metadata({ examples: ['shop'] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('インラインスクリプトタグID'),
                          v.metadata({ examples: [1342332] }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        oauth_application_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('アプリID'),
                          v.metadata({ examples: [8102] }),
                        ),
                        script: v.pipe(
                          v.string(),
                          v.description('インラインスクリプト'),
                          v.metadata({ examples: ['console.log("aaaaa")'] }),
                        ),
                        trigger_event: v.pipe(
                          v.literal('object_builded'),
                          v.description(
                            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                          ),
                          v.metadata({ examples: ['object_builded'] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      v.object({
        inlineScriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          inline_script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['all', 'thanks_page', 'cart']),
                v.description(
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              script: v.pipe(
                v.string(),
                v.description('インラインスクリプト'),
                v.metadata({ examples: ['console.log("aaaaa")'] }),
              ),
              trigger_event: v.pipe(
                v.literal('object_builded'),
                v.description(
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                ),
                v.metadata({ examples: ['object_builded'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        inlineScriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.partial(
                  v.object({
                    script_tags: v.array(
                      v.partial(
                        v.strictObject({
                          display_scope: v.pipe(
                            v.picklist(['all', 'shop', 'thanks_page', 'cart']),
                            v.description(
                              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                            ),
                            v.metadata({ examples: ['shop'] }),
                          ),
                          id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('スクリプトタグID'),
                            v.metadata({ examples: [1342332] }),
                          ),
                          make_date: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('作成日時'),
                            v.metadata({ examples: [1465784944] }),
                          ),
                          src: v.pipe(
                            v.string(),
                            v.description('スクリプトURL'),
                            v.metadata({ examples: ['https://example.com/example.js'] }),
                          ),
                          update_date: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('更新日時'),
                            v.metadata({ examples: [1494496809] }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
                v.partial(
                  v.object({
                    script_tag: v.partial(
                      v.strictObject({
                        display_scope: v.pipe(
                          v.picklist(['all', 'shop', 'thanks_page', 'cart']),
                          v.description(
                            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          ),
                          v.metadata({ examples: ['shop'] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('スクリプトタグID'),
                          v.metadata({ examples: [1342332] }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        src: v.pipe(
                          v.string(),
                          v.description('スクリプトURL'),
                          v.metadata({ examples: ['https://example.com/example.js'] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      v.partial(
        v.object({
          script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['all', 'shop', 'thanks_page', 'cart']),
                v.description(
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              src: v.pipe(
                v.string(),
                v.description('スクリプトURL'),
                v.metadata({ examples: ['https://example.com/example.js'] }),
              ),
            }),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    script_tag: v.partial(
                      v.strictObject({
                        display_scope: v.pipe(
                          v.picklist(['all', 'shop', 'thanks_page', 'cart']),
                          v.description(
                            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          ),
                          v.metadata({ examples: ['shop'] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('スクリプトタグID'),
                          v.metadata({ examples: [1342332] }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        src: v.pipe(
                          v.string(),
                          v.description('スクリプトURL'),
                          v.metadata({ examples: ['https://example.com/example.js'] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      v.object({
        scriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
                v.partial(
                  v.object({
                    script_tag: v.partial(
                      v.strictObject({
                        display_scope: v.pipe(
                          v.picklist(['all', 'shop', 'thanks_page', 'cart']),
                          v.description(
                            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          ),
                          v.metadata({ examples: ['shop'] }),
                        ),
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('スクリプトタグID'),
                          v.metadata({ examples: [1342332] }),
                        ),
                        make_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('作成日時'),
                          v.metadata({ examples: [1465784944] }),
                        ),
                        src: v.pipe(
                          v.string(),
                          v.description('スクリプトURL'),
                          v.metadata({ examples: ['https://example.com/example.js'] }),
                        ),
                        update_date: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('更新日時'),
                          v.metadata({ examples: [1494496809] }),
                        ),
                      }),
                    ),
                  }),
                ),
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
      v.object({
        scriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['all', 'shop', 'thanks_page', 'cart']),
                v.description(
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              src: v.pipe(
                v.string(),
                v.description('スクリプトURL'),
                v.metadata({ examples: ['https://example.com/example.js'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        scriptTagId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
