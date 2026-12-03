import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PoolSchema,
  PoolCollectionSchema,
  AlreadyExistsResponse,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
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

export const poolsHandler = new Hono()
  .get(
    '/pools',
    describeRoute({
      operationId: 'get_pools',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PoolCollectionSchema)) },
          },
          description: 'List of pools.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List pools',
      tags: ['Pool'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pools',
    describeRoute({
      operationId: 'post_pool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PoolSchema)) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'Create a pool',
      tags: ['Pool'],
    }),
    validator('json', toStandardSchemaV1(PoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pools/:pool_name',
    describeRoute({
      operationId: 'get_pool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PoolSchema)) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a pool',
      tags: ['Pool'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pool_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pools/:pool_name',
    describeRoute({
      operationId: 'delete_pool',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a pool',
      tags: ['Pool'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pool_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pools/:pool_name',
    describeRoute({
      operationId: 'patch_pool',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PoolSchema)) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
        '409': AlreadyExistsResponse,
      },
      summary: 'Update a pool',
      tags: ['Pool'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pool_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ update_mask: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(PoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
