import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dbaasIntegrationSettingsHandler = new Hono().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'integration-type': Schema.String,
        'source-type': Schema.String,
        'dest-type': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
