import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectionTokenSchema,
  ConnectionTokenRequestSchema,
  PaginatedConnectionTokenListSchema,
  PaginatedRACDeviceListSchema,
  PatchedConnectionTokenRequestSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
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

export const racHandler = new Hono()
  .get(
    '/rac/connection_tokens/',
    describeRoute({
      operationId: 'rac_connection_tokens_list',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedConnectionTokenListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          device: Type.Optional(Type.String({ format: 'uuid' })),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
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
          page_size: Type.Optional(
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
          provider: Type.Optional(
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
          search: Type.Optional(Type.String()),
          session__user: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/connection_tokens/:connection_token_uuid/',
    describeRoute({
      operationId: 'rac_connection_tokens_retrieve',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionTokenSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rac/connection_tokens/:connection_token_uuid/',
    describeRoute({
      operationId: 'rac_connection_tokens_update',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionTokenSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ConnectionTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rac/connection_tokens/:connection_token_uuid/',
    describeRoute({
      operationId: 'rac_connection_tokens_destroy',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rac/connection_tokens/:connection_token_uuid/',
    describeRoute({
      operationId: 'rac_connection_tokens_partial_update',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectionTokenSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedConnectionTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/connection_tokens/:connection_token_uuid/used_by/',
    describeRoute({
      operationId: 'rac_connection_tokens_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ connection_token_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/devices/',
    describeRoute({
      operationId: 'rac_devices_list',
      description: 'List devices accessible through a RAC provider',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedRACDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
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
          page_size: Type.Optional(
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
          provider: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
