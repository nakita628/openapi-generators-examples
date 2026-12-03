import { Hono } from 'hono'
import { getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeHandler } from '../routes'

export const dbaasIntegrationSettingsHandler = new Hono().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
  getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
