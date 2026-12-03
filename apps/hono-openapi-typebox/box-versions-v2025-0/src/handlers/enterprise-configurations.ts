import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, EnterpriseConfigurationSchema } from '../components'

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

export const enterpriseConfigurationsHandler = new Hono().get(
  '/enterprise_configurations/:enterprise_id',
  describeRoute({
    operationId: 'get_enterprise_configurations_id_v2025.0',
    summary: 'Get enterprise configuration',
    description: 'Retrieves the configuration for an enterprise.',
    responses: {
      '200': {
        description: 'Returns the enterprise configuration.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EnterpriseConfigurationSchema)),
          },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Enterprise Configurations'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ enterprise_id: Type.String() }))),
  validator('query', toStandardSchemaV1(Type.Object({ categories: Type.Array(Type.String()) }))),
  validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
  (c) => { throw new Error('Not implemented') },
)
