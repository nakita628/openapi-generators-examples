import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DbaasIntegrationSettingsDatadogSchema } from '../components'

export const dbaasExternalIntegrationSettingsDatadogHandler = new Hono()
  .get(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    tbValidator('param', Type.Object({ 'integration-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    tbValidator('param', Type.Object({ 'integration-id': Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({ settings: Type.Optional(DbaasIntegrationSettingsDatadogSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
