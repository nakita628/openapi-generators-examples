import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ServiceSchema, ErrorResponse } from '../components'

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

export const servicesHandler = new Hono()
  .get(
    '/services/',
    describeRoute({
      operationId: 'getServices',
      summary: 'List add-on services',
      tags: ['service'],
      responses: {
        '200': {
          description: 'services',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ServiceSchema))) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName',
    describeRoute({
      operationId: 'showService',
      summary: 'Get an add-on service',
      tags: ['service'],
      responses: {
        '200': {
          description: 'services',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ addonName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName/manifest',
    describeRoute({
      operationId: 'showServiceManifest',
      summary: "Get an add-on service's manifest",
      tags: ['service'],
      responses: {
        '201': {
          description: 'retrieving from provider',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ addonName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
