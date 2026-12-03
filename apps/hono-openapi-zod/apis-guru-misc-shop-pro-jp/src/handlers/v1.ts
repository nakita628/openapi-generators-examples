import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  inline_script_tags: z
                    .array(
                      z.strictObject({
                        account_id: z
                          .string()
                          .meta({ description: 'アカウントID', examples: ['PA04511366'] })
                          .exactOptional(),
                        display_scope: z
                          .enum(['all', 'thanks_page', 'cart'])
                          .meta({
                            description:
                              'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                            examples: ['shop'],
                          })
                          .exactOptional(),
                        id: z
                          .int()
                          .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
                          .exactOptional(),
                        make_date: z
                          .int()
                          .meta({ description: '作成日時', examples: [1465784944] })
                          .exactOptional(),
                        oauth_application_id: z
                          .int()
                          .meta({ description: 'アプリID', examples: [8102] })
                          .exactOptional(),
                        script: z
                          .string()
                          .meta({
                            description: 'インラインスクリプト',
                            examples: ['console.log("aaaaa")'],
                          })
                          .exactOptional(),
                        trigger_event: z
                          .literal('object_builded')
                          .meta({
                            description:
                              'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                            examples: ['object_builded'],
                          })
                          .exactOptional(),
                        update_date: z
                          .int()
                          .meta({ description: '更新日時', examples: [1494496809] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
                z.object({
                  inline_script_tag: z
                    .strictObject({
                      account_id: z
                        .string()
                        .meta({ description: 'アカウントID', examples: ['PA04511366'] })
                        .exactOptional(),
                      display_scope: z
                        .enum(['all', 'thanks_page', 'cart'])
                        .meta({
                          description:
                            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          examples: ['shop'],
                        })
                        .exactOptional(),
                      id: z
                        .int()
                        .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
                        .exactOptional(),
                      make_date: z
                        .int()
                        .meta({ description: '作成日時', examples: [1465784944] })
                        .exactOptional(),
                      oauth_application_id: z
                        .int()
                        .meta({ description: 'アプリID', examples: [8102] })
                        .exactOptional(),
                      script: z
                        .string()
                        .meta({
                          description: 'インラインスクリプト',
                          examples: ['console.log("aaaaa")'],
                        })
                        .exactOptional(),
                      trigger_event: z
                        .literal('object_builded')
                        .meta({
                          description:
                            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                          examples: ['object_builded'],
                        })
                        .exactOptional(),
                      update_date: z
                        .int()
                        .meta({ description: '更新日時', examples: [1494496809] })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
      z.object({
        inline_script_tag: z
          .object({
            display_scope: z
              .enum(['all', 'thanks_page', 'cart'])
              .meta({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            script: z
              .string()
              .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
              .exactOptional(),
            trigger_event: z
              .literal('object_builded')
              .meta({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                examples: ['object_builded'],
              })
              .exactOptional(),
          })
          .exactOptional(),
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
                z.object({
                  inline_script_tag: z
                    .strictObject({
                      account_id: z
                        .string()
                        .meta({ description: 'アカウントID', examples: ['PA04511366'] })
                        .exactOptional(),
                      display_scope: z
                        .enum(['all', 'thanks_page', 'cart'])
                        .meta({
                          description:
                            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          examples: ['shop'],
                        })
                        .exactOptional(),
                      id: z
                        .int()
                        .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
                        .exactOptional(),
                      make_date: z
                        .int()
                        .meta({ description: '作成日時', examples: [1465784944] })
                        .exactOptional(),
                      oauth_application_id: z
                        .int()
                        .meta({ description: 'アプリID', examples: [8102] })
                        .exactOptional(),
                      script: z
                        .string()
                        .meta({
                          description: 'インラインスクリプト',
                          examples: ['console.log("aaaaa")'],
                        })
                        .exactOptional(),
                      trigger_event: z
                        .literal('object_builded')
                        .meta({
                          description:
                            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                          examples: ['object_builded'],
                        })
                        .exactOptional(),
                      update_date: z
                        .int()
                        .meta({ description: '更新日時', examples: [1494496809] })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
      z.object({
        inlineScriptTagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  inline_script_tag: z
                    .strictObject({
                      account_id: z
                        .string()
                        .meta({ description: 'アカウントID', examples: ['PA04511366'] })
                        .exactOptional(),
                      display_scope: z
                        .enum(['all', 'thanks_page', 'cart'])
                        .meta({
                          description:
                            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          examples: ['shop'],
                        })
                        .exactOptional(),
                      id: z
                        .int()
                        .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
                        .exactOptional(),
                      make_date: z
                        .int()
                        .meta({ description: '作成日時', examples: [1465784944] })
                        .exactOptional(),
                      oauth_application_id: z
                        .int()
                        .meta({ description: 'アプリID', examples: [8102] })
                        .exactOptional(),
                      script: z
                        .string()
                        .meta({
                          description: 'インラインスクリプト',
                          examples: ['console.log("aaaaa")'],
                        })
                        .exactOptional(),
                      trigger_event: z
                        .literal('object_builded')
                        .meta({
                          description:
                            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                          examples: ['object_builded'],
                        })
                        .exactOptional(),
                      update_date: z
                        .int()
                        .meta({ description: '更新日時', examples: [1494496809] })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
      z.object({
        inlineScriptTagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        inline_script_tag: z
          .object({
            display_scope: z
              .enum(['all', 'thanks_page', 'cart'])
              .meta({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            script: z
              .string()
              .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
              .exactOptional(),
            trigger_event: z
              .literal('object_builded')
              .meta({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                examples: ['object_builded'],
              })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        inlineScriptTagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  script_tags: z
                    .array(
                      z.strictObject({
                        display_scope: z
                          .enum(['all', 'shop', 'thanks_page', 'cart'])
                          .meta({
                            description:
                              'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                            examples: ['shop'],
                          })
                          .exactOptional(),
                        id: z
                          .int()
                          .meta({ description: 'スクリプトタグID', examples: [1342332] })
                          .exactOptional(),
                        make_date: z
                          .int()
                          .meta({ description: '作成日時', examples: [1465784944] })
                          .exactOptional(),
                        src: z
                          .string()
                          .meta({
                            description: 'スクリプトURL',
                            examples: ['https://example.com/example.js'],
                          })
                          .exactOptional(),
                        update_date: z
                          .int()
                          .meta({ description: '更新日時', examples: [1494496809] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
                z.object({
                  script_tag: z
                    .strictObject({
                      display_scope: z
                        .enum(['all', 'shop', 'thanks_page', 'cart'])
                        .meta({
                          description:
                            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          examples: ['shop'],
                        })
                        .exactOptional(),
                      id: z
                        .int()
                        .meta({ description: 'スクリプトタグID', examples: [1342332] })
                        .exactOptional(),
                      make_date: z
                        .int()
                        .meta({ description: '作成日時', examples: [1465784944] })
                        .exactOptional(),
                      src: z
                        .string()
                        .meta({
                          description: 'スクリプトURL',
                          examples: ['https://example.com/example.js'],
                        })
                        .exactOptional(),
                      update_date: z
                        .int()
                        .meta({ description: '更新日時', examples: [1494496809] })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
      z.object({
        script_tag: z
          .object({
            display_scope: z
              .enum(['all', 'shop', 'thanks_page', 'cart'])
              .meta({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            src: z
              .string()
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
              .exactOptional(),
          })
          .exactOptional(),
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
                z.object({
                  script_tag: z
                    .strictObject({
                      display_scope: z
                        .enum(['all', 'shop', 'thanks_page', 'cart'])
                        .meta({
                          description:
                            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          examples: ['shop'],
                        })
                        .exactOptional(),
                      id: z
                        .int()
                        .meta({ description: 'スクリプトタグID', examples: [1342332] })
                        .exactOptional(),
                      make_date: z
                        .int()
                        .meta({ description: '作成日時', examples: [1465784944] })
                        .exactOptional(),
                      src: z
                        .string()
                        .meta({
                          description: 'スクリプトURL',
                          examples: ['https://example.com/example.js'],
                        })
                        .exactOptional(),
                      update_date: z
                        .int()
                        .meta({ description: '更新日時', examples: [1494496809] })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
      z.object({
        scriptTagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  script_tag: z
                    .strictObject({
                      display_scope: z
                        .enum(['all', 'shop', 'thanks_page', 'cart'])
                        .meta({
                          description:
                            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                          examples: ['shop'],
                        })
                        .exactOptional(),
                      id: z
                        .int()
                        .meta({ description: 'スクリプトタグID', examples: [1342332] })
                        .exactOptional(),
                      make_date: z
                        .int()
                        .meta({ description: '作成日時', examples: [1465784944] })
                        .exactOptional(),
                      src: z
                        .string()
                        .meta({
                          description: 'スクリプトURL',
                          examples: ['https://example.com/example.js'],
                        })
                        .exactOptional(),
                      update_date: z
                        .int()
                        .meta({ description: '更新日時', examples: [1494496809] })
                        .exactOptional(),
                    })
                    .exactOptional(),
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
      z.object({
        scriptTagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        script_tag: z
          .object({
            display_scope: z
              .enum(['all', 'shop', 'thanks_page', 'cart'])
              .meta({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            src: z
              .string()
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        scriptTagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
