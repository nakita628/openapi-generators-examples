import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    describeRoute({
      operationId: 'get_buckets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          'collection:schema': Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.Unknown),
                          ),
                          'group:schema': Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.Unknown),
                          ),
                          'record:schema': Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.Unknown),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.entries(input).every(
                            ([key, value]) =>
                              ['collection:schema', 'group:schema', 'record:schema'].includes(
                                key,
                              ) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                          ),
                        ),
                      ),
                    ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
                  }),
                ),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Buckets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
          'if-none-match': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/monitor/collections/changes/records',
    describeRoute({
      operationId: 'get_changess',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.Struct({
                        bucket: Schema.String,
                        collection: Schema.String,
                        host: Schema.String,
                      }),
                    ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
                  }),
                ),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Changess'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
          'if-none-match': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bid/collections/:cid/changeset',
    describeRoute({
      operationId: 'get_collection-changeset',
      responses: { default: { description: 'UNDOCUMENTED RESPONSE' } },
      security: [],
      tags: ['Collection-changeset'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String, cid: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _since: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$/))),
          _expected: Schema.String,
          _limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          bucket: Schema.optionalKey(Schema.String),
          collection: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections',
    describeRoute({
      operationId: 'get_collections',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          cache_expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          schema: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.entries(input).every(
                            ([key, value]) =>
                              ['cache_expires', 'schema'].includes(key) ||
                              Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                          ),
                        ),
                      ),
                    ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
                  }),
                ),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Collections'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
          'if-none-match': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records',
    describeRoute({
      operationId: 'get_records',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).pipe(
                      Schema.withDecodingDefault(Effect.succeed([])),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Records'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket_id: Schema.String, collection_id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
          'if-none-match': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records/:id',
    describeRoute({
      operationId: 'get_record',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                    permissions: Schema.optionalKey(
                      Schema.Struct({
                        read: Schema.optionalKey(Schema.Array(Schema.String)),
                        write: Schema.optionalKey(Schema.Array(Schema.String)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Return the target object.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The object does not exist or was deleted.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Records'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          collection_id: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
          'if-none-match': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    describeRoute({
      operationId: 'create_attachment',
      responses: { default: { description: 'UNDOCUMENTED RESPONSE' } },
      security: [],
      tags: ['Attachment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          collection_id: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    describeRoute({
      operationId: 'delete_attachment',
      responses: { default: { description: 'UNDOCUMENTED RESPONSE' } },
      security: [],
      tags: ['Attachment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucket_id: Schema.String,
          collection_id: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:id',
    describeRoute({
      operationId: 'get_collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          cache_expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          schema: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.entries(input).every(
                            ([key, value]) =>
                              ['cache_expires', 'schema'].includes(key) ||
                              Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                          ),
                        ),
                      ),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Struct({
                        read: Schema.optionalKey(Schema.Array(Schema.String)),
                        'record:create': Schema.optionalKey(Schema.Array(Schema.String)),
                        write: Schema.optionalKey(Schema.Array(Schema.String)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Return the target object.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The object does not exist or was deleted.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Collections'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket_id: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
          'if-none-match': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups',
    describeRoute({
      operationId: 'get_groups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          members: Schema.Array(Schema.String).pipe(
                            Schema.withDecodingDefault(Effect.succeed([])),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.entries(input).every(
                            ([key, value]) =>
                              ['members'].includes(key) ||
                              Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                          ),
                        ),
                      ),
                    ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
                  }),
                ),
              ),
            },
          },
          description: 'Return a list of matching objects.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          _token: Schema.optionalKey(Schema.String),
          _since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _to: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          id: Schema.optionalKey(Schema.String),
          last_modified: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9223372036854776000),
              ),
          ),
          _fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
          'if-none-match': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups/:id',
    describeRoute({
      operationId: 'get_group',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.StructWithRest(
                      Schema.Struct({
                        members: Schema.Array(Schema.String).pipe(
                          Schema.withDecodingDefault(Effect.succeed([])),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.entries(input).every(
                          ([key, value]) =>
                            ['members'].includes(key) ||
                            Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                        ),
                      ),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Struct({
                        read: Schema.optionalKey(Schema.Array(Schema.String)),
                        write: Schema.optionalKey(Schema.Array(Schema.String)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Return the target object.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The object does not exist or was deleted.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Groups'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket_id: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
          'if-none-match': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:id',
    describeRoute({
      operationId: 'get_bucket',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          'collection:schema': Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.Unknown),
                          ),
                          'group:schema': Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.Unknown),
                          ),
                          'record:schema': Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.Unknown),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.entries(input).every(
                            ([key, value]) =>
                              ['collection:schema', 'group:schema', 'record:schema'].includes(
                                key,
                              ) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
                          ),
                        ),
                      ),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Struct({
                        'collection:create': Schema.optionalKey(Schema.Array(Schema.String)),
                        'group:create': Schema.optionalKey(Schema.Array(Schema.String)),
                        read: Schema.optionalKey(Schema.Array(Schema.String)),
                        write: Schema.optionalKey(Schema.Array(Schema.String)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Return the target object.',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '304': {
          description: 'Reponse has not changed since value in If-None-Match header',
          headers: {
            Etag: { schema: { pattern: '^"([0-9]+?)"$|\\*', type: 'string' } },
            'Last-Modified': { schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is invalid.',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The request is missing authentication headers.',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description:
            'The user is not allowed to perform the operation, or the resource is not accessible.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'The object does not exist or was deleted.',
        },
        '406': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: "The client doesn't accept supported responses Content-Type.",
        },
        '412': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Object was changed or deleted since value in `If-Match` header.',
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()),
                    details: Schema.optionalKey(Schema.Unknown),
                    errno: Schema.Number.check(Schema.isInt()),
                    error: Schema.String,
                    info: Schema.optionalKey(Schema.String),
                    message: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error.',
        },
      },
      security: [],
      tags: ['Buckets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
          'if-none-match': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
