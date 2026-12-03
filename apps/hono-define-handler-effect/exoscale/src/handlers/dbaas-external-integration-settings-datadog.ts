import { Hono } from 'hono'
import {
  getDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler,
  postDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler,
} from '../routes'

export const dbaasExternalIntegrationSettingsDatadogHandler = new Hono()
  .get(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    getDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    postDbaasExternalIntegrationSettingsDatadogIntegrationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
