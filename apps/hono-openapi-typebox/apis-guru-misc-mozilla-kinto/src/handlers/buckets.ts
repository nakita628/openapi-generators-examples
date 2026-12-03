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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            'collection:schema': Type.Optional(
                              Type.Record(Type.String(), Type.Any()),
                            ),
                            'group:schema': Type.Optional(Type.Record(Type.String(), Type.Any())),
                            'record:schema': Type.Optional(Type.Record(Type.String(), Type.Any())),
                          },
                          { additionalProperties: Type.Any() },
                        ),
                        { default: [] },
                      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          _limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _sort: Type.Optional(Type.Array(Type.String())),
          _token: Type.Optional(Type.String()),
          _since: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _to: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _before: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id: Type.Optional(Type.String()),
          last_modified: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _fields: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
          'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          bucket: Type.String(),
                          collection: Type.String(),
                          host: Type.String(),
                        }),
                        { default: [] },
                      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          _limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _sort: Type.Optional(Type.Array(Type.String())),
          _token: Type.Optional(Type.String()),
          _since: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _to: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _before: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id: Type.Optional(Type.String()),
          last_modified: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _fields: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
          'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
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
    validator('param', toStandardSchemaV1(Type.Object({ bid: Type.String(), cid: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          _since: Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$' })),
          _expected: Type.String(),
          _limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          bucket: Type.Optional(Type.String()),
          collection: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            cache_expires: Type.Optional(Type.Integer()),
                            schema: Type.Optional(Type.Record(Type.String(), Type.Any())),
                          },
                          { additionalProperties: Type.Any() },
                        ),
                        { default: [] },
                      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ bucket_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          _limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _sort: Type.Optional(Type.Array(Type.String())),
          _token: Type.Optional(Type.String()),
          _since: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _to: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _before: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id: Type.Optional(Type.String()),
          last_modified: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _fields: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
          'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(Type.Record(Type.String(), Type.Any()), { default: [] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ bucket_id: Type.String(), collection_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          _limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _sort: Type.Optional(Type.Array(Type.String())),
          _token: Type.Optional(Type.String()),
          _since: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _to: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _before: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id: Type.Optional(Type.String()),
          last_modified: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _fields: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
          'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Record(Type.String(), Type.Any())),
                    permissions: Type.Optional(
                      Type.Object({
                        read: Type.Optional(Type.Array(Type.String())),
                        write: Type.Optional(Type.Array(Type.String())),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({ bucket_id: Type.String(), collection_id: Type.String(), id: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ _fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
          'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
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
      toStandardSchemaV1(
        Type.Object({ bucket_id: Type.String(), collection_id: Type.String(), id: Type.String() }),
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
      toStandardSchemaV1(
        Type.Object({ bucket_id: Type.String(), collection_id: Type.String(), id: Type.String() }),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object(
                        {
                          cache_expires: Type.Optional(Type.Integer()),
                          schema: Type.Optional(Type.Record(Type.String(), Type.Any())),
                        },
                        { additionalProperties: Type.Any() },
                      ),
                    ),
                    permissions: Type.Optional(
                      Type.Object({
                        read: Type.Optional(Type.Array(Type.String())),
                        'record:create': Type.Optional(Type.Array(Type.String())),
                        write: Type.Optional(Type.Array(Type.String())),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ bucket_id: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ _fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
          'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(
                        Type.Object(
                          { members: Type.Optional(Type.Array(Type.String(), { default: [] })) },
                          { additionalProperties: Type.Any() },
                        ),
                        { default: [] },
                      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ bucket_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          _limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _sort: Type.Optional(Type.Array(Type.String())),
          _token: Type.Optional(Type.String()),
          _since: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _to: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _before: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id: Type.Optional(Type.String()),
          last_modified: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9223372036854776000,
                () => 'must be <= 9223372036854776000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          _fields: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
          'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object(
                        { members: Type.Optional(Type.Array(Type.String(), { default: [] })) },
                        { additionalProperties: Type.Any() },
                      ),
                    ),
                    permissions: Type.Optional(
                      Type.Object({
                        read: Type.Optional(Type.Array(Type.String())),
                        write: Type.Optional(Type.Array(Type.String())),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ bucket_id: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ _fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
          'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object(
                        {
                          'collection:schema': Type.Optional(
                            Type.Record(Type.String(), Type.Any()),
                          ),
                          'group:schema': Type.Optional(Type.Record(Type.String(), Type.Any())),
                          'record:schema': Type.Optional(Type.Record(Type.String(), Type.Any())),
                        },
                        { additionalProperties: Type.Any() },
                      ),
                    ),
                    permissions: Type.Optional(
                      Type.Object({
                        'collection:create': Type.Optional(Type.Array(Type.String())),
                        'group:create': Type.Optional(Type.Array(Type.String())),
                        read: Type.Optional(Type.Array(Type.String())),
                        write: Type.Optional(Type.Array(Type.String())),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer(),
                    details: Type.Optional(Type.Any()),
                    errno: Type.Integer(),
                    error: Type.String(),
                    info: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ _fields: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
          'if-none-match': Type.Optional(Type.String({ pattern: '^"([0-9]+?)"$|\\*' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
