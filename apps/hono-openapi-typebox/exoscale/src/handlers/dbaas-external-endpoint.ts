import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EnumExternalEndpointTypesSchema,
  OperationSchema,
  DbaasServiceNameSchema,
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

export const dbaasExternalEndpointHandler = new Hono()
  .put(
    '/dbaas-external-endpoint/:source-service-name/attach',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        '[BETA] Create a new DBaaS connection between a DBaaS service and an external service',
      summary: '',
      operationId: 'attach-dbaas-service-to-endpoint',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'source-service-name': DbaasServiceNameSchema })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'dest-endpoint-id': Type.String({ format: 'uuid', description: 'External endpoint id' }),
          type: EnumExternalEndpointTypesSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint/:source-service-name/detach',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '[BETA] Detach a DBaaS external integration from a service',
      summary: '',
      operationId: 'detach-dbaas-service-from-endpoint',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'source-service-name': DbaasServiceNameSchema })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'integration-id': Type.String({ format: 'uuid', description: 'External Integration ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
