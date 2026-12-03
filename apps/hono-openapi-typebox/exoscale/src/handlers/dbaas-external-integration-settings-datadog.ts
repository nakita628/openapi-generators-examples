import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OperationSchema, DbaasIntegrationSettingsDatadogSchema } from '../components'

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

export const dbaasExternalIntegrationSettingsDatadogHandler = new Hono()
  .get(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ settings: Type.Optional(DbaasIntegrationSettingsDatadogSchema) }),
                ),
              ),
            },
          },
        },
      },
      description: '[BETA] Get Datadog integration settings',
      summary: '',
      operationId: 'get-dbaas-external-integration-settings-datadog',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'integration-id': Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-integration-settings-datadog/:integration-id',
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
      description: '[BETA] Manage Datadog integration settings',
      summary: '',
      operationId: 'update-dbaas-external-integration-settings-datadog',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'integration-id': Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ settings: Type.Optional(DbaasIntegrationSettingsDatadogSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
