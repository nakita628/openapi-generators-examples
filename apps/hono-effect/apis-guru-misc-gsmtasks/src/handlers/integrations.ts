import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IntegrationRequestSchema } from '../components'

export const integrationsHandler = new Hono().post(
  '/integrations/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(IntegrationRequestSchema)),
  sValidator('form', Schema.toStandardSchemaV1(IntegrationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
