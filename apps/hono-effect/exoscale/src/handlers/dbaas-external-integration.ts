import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dbaasExternalIntegrationHandler = new Hono().get(
  '/dbaas-external-integration/:integration-id',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'integration-id': Schema.String.check(Schema.isUUID()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
