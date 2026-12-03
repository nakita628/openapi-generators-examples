import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PublicPrivatelinkAvailabilityListResponseSchema,
  PublicStaticIPAvailabilityListResponseSchema,
  OsAvailablePluginsResponseSchema,
  PgAvailableExtensionsResponseSchema,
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

export const tenantsHandler = new Hono()
  .get(
    '/tenants/:tenant/privatelink-availability',
    describeRoute({
      summary: 'List privatelink clouds and prices',
      tags: ['Cloud_platforms'],
      operationId: 'PublicPrivatelinkAvailabilityList',
      description:
        '<p>Returns a list of cloud platforms supporting privatelink along with privatelink costs for specific cloud platforms.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicPrivatelinkAvailabilityListResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenant: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/static-ip-availability',
    describeRoute({
      summary: 'List static IP clouds and prices',
      tags: ['Cloud_platforms'],
      operationId: 'PublicStaticIPAvailabilityList',
      description:
        '<p>Returns a list of cloud platforms supporting static IP addresses along with static IP addresses costs for specific cloud platforms.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicStaticIPAvailabilityListResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenant: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/os-available-plugins',
    describeRoute({
      summary: 'List OpenSearch plugins available for this tenant grouped by OpenSearch version',
      tags: ['Service'],
      operationId: 'OsAvailablePlugins',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OsAvailablePluginsResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Server got itself in trouble',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Literal('internal_server_error', {
                              description: 'internal_server_error: Internal server error',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenant: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/pg-available-extensions',
    describeRoute({
      summary: 'List PostgreSQL extensions available for this tenant grouped by PG version',
      tags: ['Service'],
      operationId: 'PgAvailableExtensions',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PgAvailableExtensionsResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenant: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
