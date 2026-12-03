import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiErrorResponseSchema,
  RegistryConfigurationListSchema,
  RegistryConfigurationRequestSchema,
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

export const registriesHandler = new Hono()
  .get(
    '/registries',
    describeRoute({
      description: 'List all configured registries the system can/will watch',
      operationId: 'list_registries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegistryConfigurationListSchema)),
            },
          },
          description: 'Registry listing',
        },
      },
      summary: 'List configured registries',
      tags: ['Registries'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries',
    describeRoute({
      description: 'Adds a new registry to the system',
      operationId: 'create_registry',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegistryConfigurationListSchema)),
            },
          },
          description: 'Saved registry configuration',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Add a new registry',
      tags: ['Registries'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          validate: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(RegistryConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registries/:registry',
    describeRoute({
      description: 'Get information on a specific registry',
      operationId: 'get_registry',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegistryConfigurationListSchema)),
            },
          },
          description: 'Registry configuration',
        },
      },
      summary: 'Get a specific registry configuration',
      tags: ['Registries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registry: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registries/:registry',
    describeRoute({
      description: 'Replaces an existing registry record with the given record',
      operationId: 'update_registry',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegistryConfigurationListSchema)),
            },
          },
          description: 'Updated registry configuration',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Update/replace a registry configuration',
      tags: ['Registries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registry: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          validate: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(RegistryConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registries/:registry',
    describeRoute({
      description:
        'Delete a registry configuration record from the system. Does not remove any images.',
      operationId: 'delete_registry',
      responses: {
        '200': { description: 'Delete success' },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal Error',
        },
      },
      summary: 'Delete a registry configuration',
      tags: ['Registries'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ registry: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-anchore-account': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
