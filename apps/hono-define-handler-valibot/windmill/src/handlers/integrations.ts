import { Hono } from 'hono'
import { getIntegrationsHubListHandler, getIntegrationsHubAppMetaHandler } from '../routes'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/hub/list',
    getIntegrationsHubListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/integrations/hub/:app/meta',
    getIntegrationsHubAppMetaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
