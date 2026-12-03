import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProviderResourceSchema, ProviderResourcePaginatedResponseSchema } from '../components'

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

export const providerHandler = new Hono()
  .get(
    '/provider/:provider/:resourceName',
    describeRoute({
      operationId: 'ProviderResourceController_getProviderResourcesPaginated',
      summary: 'List Provider Resources',
      responses: {
        '200': {
          description: 'List of provider resources',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProviderResourcePaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
          resourceName: Type.Literal('pronunciation-dictionary'),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          resourceId: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provider/:provider/:resourceName',
    describeRoute({
      operationId: 'ProviderResourceController_createProviderResource',
      summary: 'Create Provider Resource',
      responses: {
        '201': {
          description: 'Successfully created provider resource',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderResourceSchema)) },
          },
        },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
          resourceName: Type.Literal('pronunciation-dictionary'),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'content-type': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provider/:provider/:resourceName/:id',
    describeRoute({
      operationId: 'ProviderResourceController_getProviderResource',
      summary: 'Get Provider Resource',
      responses: {
        '200': {
          description: 'Successfully retrieved provider resource',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderResourceSchema)) },
          },
        },
        '404': { description: 'Provider resource not found' },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
          resourceName: Type.Literal('pronunciation-dictionary'),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/provider/:provider/:resourceName/:id',
    describeRoute({
      operationId: 'ProviderResourceController_deleteProviderResource',
      summary: 'Delete Provider Resource',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderResourceSchema)) },
          },
        },
        '404': { description: 'Provider resource not found' },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
          resourceName: Type.Literal('pronunciation-dictionary'),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/provider/:provider/:resourceName/:id',
    describeRoute({
      operationId: 'ProviderResourceController_updateProviderResource',
      summary: 'Update Provider Resource',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProviderResourceSchema)) },
          },
        },
        '404': { description: 'Provider resource not found' },
      },
      tags: ['Provider Resources'],
      security: [{ bearer: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
          resourceName: Type.Literal('pronunciation-dictionary'),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
