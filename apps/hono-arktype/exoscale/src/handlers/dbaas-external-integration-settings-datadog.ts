import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DbaasIntegrationSettingsDatadogSchema } from '../components'

export const dbaasExternalIntegrationSettingsDatadogHandler = new Hono()
  .get(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    sValidator('param', type({ 'integration-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    sValidator('param', type({ 'integration-id': 'string.uuid' })),
    sValidator('json', type({ 'settings?': DbaasIntegrationSettingsDatadogSchema })),
    (c) => { throw new Error('Not implemented') },
  )
