import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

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

export const dbaasExternalIntegrationsHandler = new Hono().get(
  '/dbaas-external-integrations/:service-name',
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
                  'external-integrations': Type.Optional(
                    Type.Array(DbaasExternalIntegrationSchema),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description: '[BETA] List all DBaaS connections between services and external endpoints',
    summary: '',
    operationId: 'list-dbaas-external-integrations',
  }),
  validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
  (c) => { throw new Error('Not implemented') },
)
