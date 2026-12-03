import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DbaasServiceTypeSchema } from '../components'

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

export const dbaasServiceTypeHandler = new Hono()
  .get(
    '/dbaas-service-type',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    'dbaas-service-types': Type.Optional(Type.Array(DbaasServiceTypeSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
      description: 'List available service types for DBaaS',
      summary: 'DBaaS Service Types',
      operationId: 'list-dbaas-service-types',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-service-type/:service-type-name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasServiceTypeSchema)) },
          },
        },
      },
      description: 'Get a DBaaS service type',
      summary: 'Get a DBaaS service type',
      operationId: 'get-dbaas-service-type',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-type-name': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
