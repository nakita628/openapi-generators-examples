import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    inline_script_tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            account_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'アカウントID',
                                jsonSchemaExamples: ['PA04511366'],
                              }),
                            ),
                            display_scope: Schema.optionalKey(
                              Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                                description:
                                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                jsonSchemaExamples: ['shop'],
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'インラインスクリプトタグID',
                                jsonSchemaExamples: [1342332],
                              }),
                            ),
                            make_date: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: '作成日時',
                                jsonSchemaExamples: [1465784944],
                              }),
                            ),
                            oauth_application_id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'アプリID',
                                jsonSchemaExamples: [8102],
                              }),
                            ),
                            script: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'インラインスクリプト',
                                jsonSchemaExamples: ['console.log("aaaaa")'],
                              }),
                            ),
                            trigger_event: Schema.optionalKey(
                              Schema.Literal('object_builded').annotate({
                                description:
                                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                                jsonSchemaExamples: ['object_builded'],
                              }),
                            ),
                            update_date: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: '更新日時',
                                jsonSchemaExamples: [1494496809],
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'account_id',
                                'display_scope',
                                'id',
                                'make_date',
                                'oauth_application_id',
                                'script',
                                'trigger_event',
                                'update_date',
                              ].includes(key),
                            ),
                          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    inline_script_tag: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          account_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'アカウントID',
                              jsonSchemaExamples: ['PA04511366'],
                            }),
                          ),
                          display_scope: Schema.optionalKey(
                            Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                              description:
                                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                              jsonSchemaExamples: ['shop'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'インラインスクリプトタグID',
                              jsonSchemaExamples: [1342332],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          oauth_application_id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'アプリID',
                              jsonSchemaExamples: [8102],
                            }),
                          ),
                          script: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'インラインスクリプト',
                              jsonSchemaExamples: ['console.log("aaaaa")'],
                            }),
                          ),
                          trigger_event: Schema.optionalKey(
                            Schema.Literal('object_builded').annotate({
                              description:
                                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                              jsonSchemaExamples: ['object_builded'],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'account_id',
                              'display_scope',
                              'id',
                              'make_date',
                              'oauth_application_id',
                              'script',
                              'trigger_event',
                              'update_date',
                            ].includes(key),
                          ),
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
      security: [{ OAuth2: ['write_inline_script_tags'] }],
      summary: 'インラインスクリプトタグの登録',
      tags: ['inline_script'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                  description:
                    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              script: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'インラインスクリプト',
                  jsonSchemaExamples: ['console.log("aaaaa")'],
                }),
              ),
              trigger_event: Schema.optionalKey(
                Schema.Literal('object_builded').annotate({
                  description:
                    'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                  jsonSchemaExamples: ['object_builded'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    inline_script_tag: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          account_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'アカウントID',
                              jsonSchemaExamples: ['PA04511366'],
                            }),
                          ),
                          display_scope: Schema.optionalKey(
                            Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                              description:
                                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                              jsonSchemaExamples: ['shop'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'インラインスクリプトタグID',
                              jsonSchemaExamples: [1342332],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          oauth_application_id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'アプリID',
                              jsonSchemaExamples: [8102],
                            }),
                          ),
                          script: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'インラインスクリプト',
                              jsonSchemaExamples: ['console.log("aaaaa")'],
                            }),
                          ),
                          trigger_event: Schema.optionalKey(
                            Schema.Literal('object_builded').annotate({
                              description:
                                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                              jsonSchemaExamples: ['object_builded'],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'account_id',
                              'display_scope',
                              'id',
                              'make_date',
                              'oauth_application_id',
                              'script',
                              'trigger_event',
                              'update_date',
                            ].includes(key),
                          ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inlineScriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/v1/inline_script_tags/:inlineScriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'updateInlineScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    inline_script_tag: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          account_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'アカウントID',
                              jsonSchemaExamples: ['PA04511366'],
                            }),
                          ),
                          display_scope: Schema.optionalKey(
                            Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                              description:
                                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                              jsonSchemaExamples: ['shop'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'インラインスクリプトタグID',
                              jsonSchemaExamples: [1342332],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          oauth_application_id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'アプリID',
                              jsonSchemaExamples: [8102],
                            }),
                          ),
                          script: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'インラインスクリプト',
                              jsonSchemaExamples: ['console.log("aaaaa")'],
                            }),
                          ),
                          trigger_event: Schema.optionalKey(
                            Schema.Literal('object_builded').annotate({
                              description:
                                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                              jsonSchemaExamples: ['object_builded'],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'account_id',
                              'display_scope',
                              'id',
                              'make_date',
                              'oauth_application_id',
                              'script',
                              'trigger_event',
                              'update_date',
                            ].includes(key),
                          ),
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
      security: [{ OAuth2: ['write_inline_script_tags'] }],
      summary: 'インラインスクリプトタグの更新',
      tags: ['inline_script'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inlineScriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                  description:
                    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              script: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'インラインスクリプト',
                  jsonSchemaExamples: ['console.log("aaaaa")'],
                }),
              ),
              trigger_event: Schema.optionalKey(
                Schema.Literal('object_builded').annotate({
                  description:
                    'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                  jsonSchemaExamples: ['object_builded'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inlineScriptTagId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    script_tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            display_scope: Schema.optionalKey(
                              Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                                description:
                                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                                jsonSchemaExamples: ['shop'],
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'スクリプトタグID',
                                jsonSchemaExamples: [1342332],
                              }),
                            ),
                            make_date: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: '作成日時',
                                jsonSchemaExamples: [1465784944],
                              }),
                            ),
                            src: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'スクリプトURL',
                                jsonSchemaExamples: ['https://example.com/example.js'],
                              }),
                            ),
                            update_date: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: '更新日時',
                                jsonSchemaExamples: [1494496809],
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(
                                key,
                              ),
                            ),
                          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    script_tag: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          display_scope: Schema.optionalKey(
                            Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                              description:
                                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                              jsonSchemaExamples: ['shop'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'スクリプトタグID',
                              jsonSchemaExamples: [1342332],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          src: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'スクリプトURL',
                              jsonSchemaExamples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(
                              key,
                            ),
                          ),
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
      security: [{ OAuth2: ['write_script_tags'] }],
      summary: 'スクリプトタグの作成',
      tags: ['script(deprecated)'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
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
    '/v1/script_tags/:scriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'getScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    script_tag: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          display_scope: Schema.optionalKey(
                            Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                              description:
                                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                              jsonSchemaExamples: ['shop'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'スクリプトタグID',
                              jsonSchemaExamples: [1342332],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          src: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'スクリプトURL',
                              jsonSchemaExamples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(
                              key,
                            ),
                          ),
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
    validator(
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
    '/v1/script_tags/:scriptTagId.json',
    describeRoute({
      description: '',
      operationId: 'updateScriptTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    script_tag: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          display_scope: Schema.optionalKey(
                            Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                              description:
                                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                              jsonSchemaExamples: ['shop'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'スクリプトタグID',
                              jsonSchemaExamples: [1342332],
                            }),
                          ),
                          make_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '作成日時',
                              jsonSchemaExamples: [1465784944],
                            }),
                          ),
                          src: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'スクリプトURL',
                              jsonSchemaExamples: ['https://example.com/example.js'],
                            }),
                          ),
                          update_date: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: '更新日時',
                              jsonSchemaExamples: [1494496809],
                            }),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(
                              key,
                            ),
                          ),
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
      security: [{ OAuth2: ['write_script_tags'] }],
      summary: 'スクリプトタグの更新',
      tags: ['script(deprecated)'],
    }),
    validator(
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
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
