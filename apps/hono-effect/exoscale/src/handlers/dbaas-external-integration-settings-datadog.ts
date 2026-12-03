import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DbaasIntegrationSettingsDatadogSchema } from '../components'

export const dbaasExternalIntegrationSettingsDatadogHandler = new Hono()
  .get(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'integration-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'integration-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ settings: Schema.optionalKey(DbaasIntegrationSettingsDatadogSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
