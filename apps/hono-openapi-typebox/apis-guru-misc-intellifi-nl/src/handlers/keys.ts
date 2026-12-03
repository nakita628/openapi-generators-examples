import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdReadOnlySchema,
  KeySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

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

export const keysHandler = new Hono()
  .get(
    '/keys',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    ResponseEnvelopeSchema,
                    Type.Object({ results: Type.Optional(Type.Array(KeySchema)) }),
                  ]),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of keys',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get all keys',
      tags: ['keys'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after: Type.Optional(Type.String({ format: 'date-time' })),
          after_id: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          before_id: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          from_id: Type.Optional(Type.String()),
          id_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          populate: Type.Optional(Type.String()),
          results_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          select: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String({ default: '-id' })),
          until: Type.Optional(Type.String()),
          until_id: Type.Optional(Type.String()),
          timeout_s: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id: Type.Optional(IdReadOnlySchema),
          time_created: Type.Optional(TimeCreatedSchema),
          time_updated: Type.Optional(TimeUpdatedSchema),
          secret: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          is_read_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'addKey',
      responses: { '201': OkPostResponse },
      security: [{ CookieSid: [] }],
      summary: 'Create key',
      tags: ['keys'],
    }),
    validator('json', toStandardSchemaV1(KeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getKeyById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(KeySchema)) } },
          description: 'A JSON object containing the key',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get key',
      tags: ['keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/keys/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'updateKey',
      responses: { '200': _200OkPutResponse },
      security: [{ CookieSid: [] }],
      summary: 'Update existing key',
      tags: ['keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(KeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'deleteKey',
      responses: { '200': _200OkDeleteResponse },
      security: [{ CookieSid: [] }],
      summary: 'Delete key',
      tags: ['keys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
