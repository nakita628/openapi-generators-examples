import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PortainerRegistrySchema,
  RegistriesRegistryConfigurePayloadSchema,
  RegistriesRegistryCreatePayloadSchema,
  RegistriesRegistryPingPayloadSchema,
  RegistriesRegistryPingResponseSchema,
  RegistriesRegistryUpdatePayloadSchema,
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
      description:
        'List all registries based on the current user authorizations.\nWill return all registries if using an administrator account otherwise it\nwill only return authorized registries.\n**Access policy**: restricted',
      operationId: 'RegistryList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortainerRegistrySchema))),
            },
          },
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List Registries',
      tags: ['registries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries',
    describeRoute({
      description: 'Create a new registry.\n**Access policy**: restricted',
      operationId: 'RegistryCreate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerRegistrySchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '409': {
          description:
            'Another registry with the same name or same URL & credentials already exists',
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a new registry',
      tags: ['registries'],
    }),
    validator('json', toStandardSchemaV1(RegistriesRegistryCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registries/:id',
    describeRoute({
      description: 'Retrieve details about a registry.\n**Access policy**: restricted',
      operationId: 'RegistryInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerRegistrySchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied to access registry' },
        '404': { description: 'Registry not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspect a registry',
      tags: ['registries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registries/:id',
    describeRoute({
      description: 'Update a registry\n**Access policy**: restricted',
      operationId: 'RegistryUpdate',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerRegistrySchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '404': { description: 'Registry not found' },
        '409': {
          description:
            'Another registry with the same name or same URL & credentials already exists',
        },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a registry',
      tags: ['registries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RegistriesRegistryUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registries/:id',
    describeRoute({
      description: 'Remove a registry\n**Access policy**: restricted',
      operationId: 'RegistryDelete',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '404': { description: 'Registry not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Remove a registry',
      tags: ['registries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries/:id/configure',
    describeRoute({
      description: 'Configures a registry.\n**Access policy**: restricted',
      operationId: 'RegistryConfigure',
      responses: {
        '204': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Registry not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Configures a registry',
      tags: ['registries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RegistriesRegistryConfigurePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registries/ping',
    describeRoute({
      description:
        'Test connection to a registry with provided credentials\n**Access policy**: authenticated',
      operationId: 'RegistryPing',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegistriesRegistryPingResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid request' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Test registry connection',
      tags: ['registries'],
    }),
    validator('json', toStandardSchemaV1(RegistriesRegistryPingPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
