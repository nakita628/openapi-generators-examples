import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    describeRoute({
      operationId: 'getApiKeys',
      summary: 'Get API Keys',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          object: Schema.Literal('api_key'),
                          id: Schema.String.check(
                            Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/),
                          ).annotate({
                            jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                          }),
                          type: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 3, {
                              expected: 'a string of at least 3 characters',
                            }),
                          ).annotate({ jsonSchemaExamples: ['api_key'] }),
                          subject: Schema.String.check(
                            Schema.isPattern(/^(user|org|mch)_\w{27}$/),
                          ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                          name: Schema.String.annotate({
                            jsonSchemaExamples: ['MY_SERVICE_API_KEY'],
                          }),
                          description: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 255, {
                                  expected: 'a string of at most 255 characters',
                                }),
                              ),
                            ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
                          ),
                          claims: Schema.NullOr(Schema.Unknown).annotate({
                            jsonSchemaExamples: [{ foo: 'bar' }],
                          }),
                          scopes: Schema.Array(Schema.String).annotate({
                            jsonSchemaExamples: [['read', 'write']],
                          }),
                          revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                          revocation_reason: Schema.NullOr(Schema.String).annotate({
                            jsonSchemaExamples: ['Revoked by user'],
                          }),
                          expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                          expiration: Schema.NullOr(Schema.Number).annotate({
                            description:
                              'The timestamp for when the API key will expire, in milliseconds',
                            jsonSchemaExamples: [1716883200],
                          }),
                          created_by: Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
                          ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                          last_used_at: Schema.NullOr(Schema.Number).annotate({
                            description:
                              'The timestamp for when the API key was last used, in milliseconds',
                            jsonSchemaExamples: [1716883200],
                          }),
                          created_at: Schema.Number.annotate({
                            description:
                              'The timestamp for when the API key was created, in milliseconds',
                            jsonSchemaExamples: [1716883200],
                          }),
                          updated_at: Schema.Number.annotate({
                            description:
                              'The timestamp for when the API key was last updated, in milliseconds',
                            jsonSchemaExamples: [1716883200],
                          }),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'object',
                              'id',
                              'type',
                              'subject',
                              'name',
                              'description',
                              'claims',
                              'scopes',
                              'revoked',
                              'revocation_reason',
                              'expired',
                              'expiration',
                              'created_by',
                              'last_used_at',
                              'created_at',
                              'updated_at',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                    total_count: Schema.Number,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('api_key'))),
          subject: Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
          include_invalid: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isGreaterThanOrEqualTo(0)),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    describeRoute({
      operationId: 'createApiKey',
      summary: 'Create an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      object: Schema.Literal('api_key'),
                      id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
                        jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: ['api_key'] }),
                      subject: Schema.String.check(
                        Schema.isPattern(/^(user|org|mch)_\w{27}$/),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
                      description: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 255, {
                              expected: 'a string of at most 255 characters',
                            }),
                          ),
                        ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
                      ),
                      claims: Schema.NullOr(Schema.Unknown).annotate({
                        jsonSchemaExamples: [{ foo: 'bar' }],
                      }),
                      scopes: Schema.Array(Schema.String).annotate({
                        jsonSchemaExamples: [['read', 'write']],
                      }),
                      secret: Schema.String.annotate({
                        jsonSchemaExamples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'],
                      }),
                      revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      revocation_reason: Schema.NullOr(Schema.String).annotate({
                        jsonSchemaExamples: ['Revoked by user'],
                      }),
                      expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      expiration: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key will expire, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_by: Schema.NullOr(
                        Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      last_used_at: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key was last used, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      updated_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'object',
                          'id',
                          'type',
                          'subject',
                          'name',
                          'description',
                          'claims',
                          'scopes',
                          'secret',
                          'revoked',
                          'revocation_reason',
                          'expired',
                          'expiration',
                          'created_by',
                          'last_used_at',
                          'created_at',
                          'updated_at',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: '409 Conflict',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ).pipe(Schema.withDecodingDefault(Effect.succeed('api_key'))),
            name: Schema.String.check(
              Schema.isPattern(/^(\S(.*\S)?)?$/),
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ),
            ),
            subject: Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
            claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            scopes: Schema.Array(Schema.String).pipe(
              Schema.withDecodingDefault(Effect.succeed([])),
            ),
            created_by: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isPattern(/^user_\w{27}$/))),
            ),
            seconds_until_expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'type',
                'name',
                'description',
                'subject',
                'claims',
                'scopes',
                'created_by',
                'seconds_until_expiration',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID',
    describeRoute({
      operationId: 'getApiKey',
      summary: 'Get an API Key by ID',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      object: Schema.Literal('api_key'),
                      id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
                        jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: ['api_key'] }),
                      subject: Schema.String.check(
                        Schema.isPattern(/^(user|org|mch)_\w{27}$/),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
                      description: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 255, {
                              expected: 'a string of at most 255 characters',
                            }),
                          ),
                        ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
                      ),
                      claims: Schema.NullOr(Schema.Unknown).annotate({
                        jsonSchemaExamples: [{ foo: 'bar' }],
                      }),
                      scopes: Schema.Array(Schema.String).annotate({
                        jsonSchemaExamples: [['read', 'write']],
                      }),
                      revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      revocation_reason: Schema.NullOr(Schema.String).annotate({
                        jsonSchemaExamples: ['Revoked by user'],
                      }),
                      expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      expiration: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key will expire, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_by: Schema.NullOr(
                        Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      last_used_at: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key was last used, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      updated_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'object',
                          'id',
                          'type',
                          'subject',
                          'name',
                          'description',
                          'claims',
                          'scopes',
                          'revoked',
                          'revocation_reason',
                          'expired',
                          'expiration',
                          'created_by',
                          'last_used_at',
                          'created_at',
                          'updated_at',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:apiKeyID',
    describeRoute({
      operationId: 'deleteApiKey',
      summary: 'Delete an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.annotate({
                      jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                    }),
                    object: Schema.Literal('api_key'),
                    deleted: Schema.Literal(true),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:apiKeyID',
    describeRoute({
      operationId: 'updateApiKey',
      summary: 'Update an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      object: Schema.Literal('api_key'),
                      id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
                        jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: ['api_key'] }),
                      subject: Schema.String.check(
                        Schema.isPattern(/^(user|org|mch)_\w{27}$/),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
                      description: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 255, {
                              expected: 'a string of at most 255 characters',
                            }),
                          ),
                        ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
                      ),
                      claims: Schema.NullOr(Schema.Unknown).annotate({
                        jsonSchemaExamples: [{ foo: 'bar' }],
                      }),
                      scopes: Schema.Array(Schema.String).annotate({
                        jsonSchemaExamples: [['read', 'write']],
                      }),
                      revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      revocation_reason: Schema.NullOr(Schema.String).annotate({
                        jsonSchemaExamples: ['Revoked by user'],
                      }),
                      expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      expiration: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key will expire, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_by: Schema.NullOr(
                        Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      last_used_at: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key was last used, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      updated_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'object',
                          'id',
                          'type',
                          'subject',
                          'name',
                          'description',
                          'claims',
                          'scopes',
                          'revoked',
                          'revocation_reason',
                          'expired',
                          'expiration',
                          'created_by',
                          'last_used_at',
                          'created_at',
                          'updated_at',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            scopes: Schema.optionalKey(Schema.Array(Schema.String)),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ),
            ),
            subject: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
            ),
            seconds_until_expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['claims', 'scopes', 'description', 'subject', 'seconds_until_expiration'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID/secret',
    describeRoute({
      operationId: 'getApiKeySecret',
      summary: 'Get an API Key Secret',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String }))),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/:apiKeyID/revoke',
    describeRoute({
      operationId: 'revokeApiKey',
      summary: 'Revoke an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      object: Schema.Literal('api_key'),
                      id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
                        jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: ['api_key'] }),
                      subject: Schema.String.check(
                        Schema.isPattern(/^(user|org|mch)_\w{27}$/),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
                      description: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 255, {
                              expected: 'a string of at most 255 characters',
                            }),
                          ),
                        ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
                      ),
                      claims: Schema.NullOr(Schema.Unknown).annotate({
                        jsonSchemaExamples: [{ foo: 'bar' }],
                      }),
                      scopes: Schema.Array(Schema.String).annotate({
                        jsonSchemaExamples: [['read', 'write']],
                      }),
                      revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      revocation_reason: Schema.NullOr(Schema.String).annotate({
                        jsonSchemaExamples: ['Revoked by user'],
                      }),
                      expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      expiration: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key will expire, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_by: Schema.NullOr(
                        Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      last_used_at: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key was last used, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      updated_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'object',
                          'id',
                          'type',
                          'subject',
                          'name',
                          'description',
                          'claims',
                          'scopes',
                          'revoked',
                          'revocation_reason',
                          'expired',
                          'expiration',
                          'created_by',
                          'last_used_at',
                          'created_at',
                          'updated_at',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['revocation_reason'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/verify',
    describeRoute({
      operationId: 'verifyApiKey',
      summary: 'Verify an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      object: Schema.Literal('api_key'),
                      id: Schema.String.check(Schema.isPattern(/^ak_[0-9A-Fa-f]{32}$/)).annotate({
                        jsonSchemaExamples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'],
                      }),
                      type: Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 3, {
                          expected: 'a string of at least 3 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: ['api_key'] }),
                      subject: Schema.String.check(
                        Schema.isPattern(/^(user|org|mch)_\w{27}$/),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      name: Schema.String.annotate({ jsonSchemaExamples: ['MY_SERVICE_API_KEY'] }),
                      description: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 255, {
                              expected: 'a string of at most 255 characters',
                            }),
                          ),
                        ).annotate({ jsonSchemaExamples: ['This is my API Key'] }),
                      ),
                      claims: Schema.NullOr(Schema.Unknown).annotate({
                        jsonSchemaExamples: [{ foo: 'bar' }],
                      }),
                      scopes: Schema.Array(Schema.String).annotate({
                        jsonSchemaExamples: [['read', 'write']],
                      }),
                      revoked: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      revocation_reason: Schema.NullOr(Schema.String).annotate({
                        jsonSchemaExamples: ['Revoked by user'],
                      }),
                      expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      expiration: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key will expire, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_by: Schema.NullOr(
                        Schema.String.check(Schema.isPattern(/^user_\w{27}$/)),
                      ).annotate({ jsonSchemaExamples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      last_used_at: Schema.NullOr(Schema.Number).annotate({
                        description:
                          'The timestamp for when the API key was last used, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      created_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was created, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                      updated_at: Schema.Number.annotate({
                        description:
                          'The timestamp for when the API key was last updated, in milliseconds',
                        jsonSchemaExamples: [1716883200],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'object',
                          'id',
                          'type',
                          'subject',
                          'name',
                          'description',
                          'claims',
                          'scopes',
                          'revoked',
                          'revocation_reason',
                          'expired',
                          'expiration',
                          'created_by',
                          'last_used_at',
                          'created_at',
                          'updated_at',
                        ].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({ jsonSchemaExamples: ['Bad Request'] }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: [
                            "Invalid 'url_parameter.example': Failed regex check",
                          ],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['bad_request'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.Array(
                      Schema.Struct({
                        message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        long_message: Schema.String.annotate({
                          jsonSchemaExamples: ['some details about the error'],
                        }),
                        code: Schema.String.annotate({ jsonSchemaExamples: ['some_error_code'] }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ secret: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['secret'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
