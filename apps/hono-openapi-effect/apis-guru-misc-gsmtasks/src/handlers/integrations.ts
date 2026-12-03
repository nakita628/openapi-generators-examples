import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { IntegrationRequestSchema } from '../components'

export const integrationsHandler = new Hono().post(
  '/integrations/',
  describeRoute({
    operationId: 'integrations_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(IntegrationRequestSchema)),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(IntegrationRequestSchema)),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['integrations'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(IntegrationRequestSchema)),
  validator('form', Schema.toStandardSchemaV1(IntegrationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
