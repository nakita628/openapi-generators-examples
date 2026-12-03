import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    inline_script_tags: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            account_id: Type.Optional(
                              Type.String({
                                description: 'アカウントID',
                                examples: ['PA04511366'],
                              }),
                            ),
                            display_scope: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('all'),
                                  Type.Literal('thanks_page'),
                                  Type.Literal('cart'),
                                ],
                                {
                                  description:
                                    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                  examples: ['shop'],
                                },
                              ),
                            ),
                            id: Type.Optional(
                              Type.Integer({
                                description: 'インラインスクリプトタグID',
                                examples: [1342332],
                              }),
                            ),
                            make_date: Type.Optional(
                              Type.Integer({ description: '作成日時', examples: [1465784944] }),
                            ),
                            oauth_application_id: Type.Optional(
                              Type.Integer({ description: 'アプリID', examples: [8102] }),
                            ),
                            script: Type.Optional(
                              Type.String({
                                description: 'インラインスクリプト',
                                examples: ['console.log("aaaaa")'],
                              }),
                            ),
                            trigger_event: Type.Optional(
                              Type.Literal('object_builded', {
                                description:
                                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                                examples: ['object_builded'],
                              }),
                            ),
                            update_date: Type.Optional(
                              Type.Integer({ description: '更新日時', examples: [1494496809] }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    inline_script_tag: Type.Optional(
                      Type.Object(
                        {
                          account_id: Type.Optional(
                            Type.String({ description: 'アカウントID', examples: ['PA04511366'] }),
                          ),
                          display_scope: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('all'),
                                Type.Literal('thanks_page'),
                                Type.Literal('cart'),
                              ],
                              {
                                description:
                                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                examples: ['shop'],
                              },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Integer({
                              description: 'インラインスクリプトタグID',
                              examples: [1342332],
                            }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          oauth_application_id: Type.Optional(
                            Type.Integer({ description: 'アプリID', examples: [8102] }),
                          ),
                          script: Type.Optional(
                            Type.String({
                              description: 'インラインスクリプト',
                              examples: ['console.log("aaaaa")'],
                            }),
                          ),
                          trigger_event: Type.Optional(
                            Type.Literal('object_builded', {
                              description:
                                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                              examples: ['object_builded'],
                            }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
      security: [{ OAuth2: ['write_inline_script_tags'] }],
      summary: 'インラインスクリプトタグの登録',
      tags: ['inline_script'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          inline_script_tag: Type.Optional(
            Type.Object({
              display_scope: Type.Optional(
                Type.Union(
                  [Type.Literal('all'), Type.Literal('thanks_page'), Type.Literal('cart')],
                  {
                    description:
                      'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                    examples: ['shop'],
                  },
                ),
              ),
              script: Type.Optional(
                Type.String({
                  description: 'インラインスクリプト',
                  examples: ['console.log("aaaaa")'],
                }),
              ),
              trigger_event: Type.Optional(
                Type.Literal('object_builded', {
                  description:
                    'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                  examples: ['object_builded'],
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
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'getInlineScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    inline_script_tag: Type.Optional(
                      Type.Object(
                        {
                          account_id: Type.Optional(
                            Type.String({ description: 'アカウントID', examples: ['PA04511366'] }),
                          ),
                          display_scope: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('all'),
                                Type.Literal('thanks_page'),
                                Type.Literal('cart'),
                              ],
                              {
                                description:
                                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                examples: ['shop'],
                              },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Integer({
                              description: 'インラインスクリプトタグID',
                              examples: [1342332],
                            }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          oauth_application_id: Type.Optional(
                            Type.Integer({ description: 'アプリID', examples: [8102] }),
                          ),
                          script: Type.Optional(
                            Type.String({
                              description: 'インラインスクリプト',
                              examples: ['console.log("aaaaa")'],
                            }),
                          ),
                          trigger_event: Type.Optional(
                            Type.Literal('object_builded', {
                              description:
                                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                              examples: ['object_builded'],
                            }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inlineScriptTagId: Codec(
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
                toStandardSchemaV1(
                  Type.Object({
                    inline_script_tag: Type.Optional(
                      Type.Object(
                        {
                          account_id: Type.Optional(
                            Type.String({ description: 'アカウントID', examples: ['PA04511366'] }),
                          ),
                          display_scope: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('all'),
                                Type.Literal('thanks_page'),
                                Type.Literal('cart'),
                              ],
                              {
                                description:
                                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                examples: ['shop'],
                              },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Integer({
                              description: 'インラインスクリプトタグID',
                              examples: [1342332],
                            }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          oauth_application_id: Type.Optional(
                            Type.Integer({ description: 'アプリID', examples: [8102] }),
                          ),
                          script: Type.Optional(
                            Type.String({
                              description: 'インラインスクリプト',
                              examples: ['console.log("aaaaa")'],
                            }),
                          ),
                          trigger_event: Type.Optional(
                            Type.Literal('object_builded', {
                              description:
                                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                              examples: ['object_builded'],
                            }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
      security: [{ OAuth2: ['write_inline_script_tags'] }],
      summary: 'インラインスクリプトタグの更新',
      tags: ['inline_script'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inlineScriptTagId: Codec(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          inline_script_tag: Type.Optional(
            Type.Object({
              display_scope: Type.Optional(
                Type.Union(
                  [Type.Literal('all'), Type.Literal('thanks_page'), Type.Literal('cart')],
                  {
                    description:
                      'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                    examples: ['shop'],
                  },
                ),
              ),
              script: Type.Optional(
                Type.String({
                  description: 'インラインスクリプト',
                  examples: ['console.log("aaaaa")'],
                }),
              ),
              trigger_event: Type.Optional(
                Type.Literal('object_builded', {
                  description:
                    'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                  examples: ['object_builded'],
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
      toStandardSchemaV1(
        Type.Object({
          inlineScriptTagId: Codec(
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
                toStandardSchemaV1(
                  Type.Object({
                    script_tags: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            display_scope: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('all'),
                                  Type.Literal('shop'),
                                  Type.Literal('thanks_page'),
                                  Type.Literal('cart'),
                                ],
                                {
                                  description:
                                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                  examples: ['shop'],
                                },
                              ),
                            ),
                            id: Type.Optional(
                              Type.Integer({
                                description: 'スクリプトタグID',
                                examples: [1342332],
                              }),
                            ),
                            make_date: Type.Optional(
                              Type.Integer({ description: '作成日時', examples: [1465784944] }),
                            ),
                            src: Type.Optional(
                              Type.String({
                                description: 'スクリプトURL',
                                examples: ['https://example.com/example.js'],
                              }),
                            ),
                            update_date: Type.Optional(
                              Type.Integer({ description: '更新日時', examples: [1494496809] }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    script_tag: Type.Optional(
                      Type.Object(
                        {
                          display_scope: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('all'),
                                Type.Literal('shop'),
                                Type.Literal('thanks_page'),
                                Type.Literal('cart'),
                              ],
                              {
                                description:
                                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                examples: ['shop'],
                              },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Integer({ description: 'スクリプトタグID', examples: [1342332] }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          src: Type.Optional(
                            Type.String({
                              description: 'スクリプトURL',
                              examples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
      security: [{ OAuth2: ['write_script_tags'] }],
      summary: 'スクリプトタグの作成',
      tags: ['script(deprecated)'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          script_tag: Type.Optional(
            Type.Object({
              display_scope: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('all'),
                    Type.Literal('shop'),
                    Type.Literal('thanks_page'),
                    Type.Literal('cart'),
                  ],
                  {
                    description:
                      'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                    examples: ['shop'],
                  },
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    script_tag: Type.Optional(
                      Type.Object(
                        {
                          display_scope: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('all'),
                                Type.Literal('shop'),
                                Type.Literal('thanks_page'),
                                Type.Literal('cart'),
                              ],
                              {
                                description:
                                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                examples: ['shop'],
                              },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Integer({ description: 'スクリプトタグID', examples: [1342332] }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          src: Type.Optional(
                            Type.String({
                              description: 'スクリプトURL',
                              examples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
    validator(
      'param',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    script_tag: Type.Optional(
                      Type.Object(
                        {
                          display_scope: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('all'),
                                Type.Literal('shop'),
                                Type.Literal('thanks_page'),
                                Type.Literal('cart'),
                              ],
                              {
                                description:
                                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                examples: ['shop'],
                              },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Integer({ description: 'スクリプトタグID', examples: [1342332] }),
                          ),
                          make_date: Type.Optional(
                            Type.Integer({ description: '作成日時', examples: [1465784944] }),
                          ),
                          src: Type.Optional(
                            Type.String({
                              description: 'スクリプトURL',
                              examples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Type.Optional(
                            Type.Integer({ description: '更新日時', examples: [1494496809] }),
                          ),
                        },
                        { additionalProperties: false },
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
      security: [{ OAuth2: ['write_script_tags'] }],
      summary: 'スクリプトタグの更新',
      tags: ['script(deprecated)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          script_tag: Type.Optional(
            Type.Object({
              display_scope: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('all'),
                    Type.Literal('shop'),
                    Type.Literal('thanks_page'),
                    Type.Literal('cart'),
                  ],
                  {
                    description:
                      'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                    examples: ['shop'],
                  },
                ),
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
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
