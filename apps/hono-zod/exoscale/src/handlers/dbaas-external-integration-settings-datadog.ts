import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DbaasIntegrationSettingsDatadogSchema } from '../components'

export const dbaasExternalIntegrationSettingsDatadogHandler = new Hono()
  .get(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    sValidator('param', z.object({ 'integration-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    sValidator('param', z.object({ 'integration-id': z.uuid() })),
    sValidator(
      'json',
      z.object({ settings: DbaasIntegrationSettingsDatadogSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
