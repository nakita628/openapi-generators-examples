import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ClientErrorSchema, EnterpriseConfigurationSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(EnterpriseConfigurationSchema)),
          },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Enterprise Configurations'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ enterprise_id: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        categories: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  ),
  (c) => { throw new Error('Not implemented') },
)
