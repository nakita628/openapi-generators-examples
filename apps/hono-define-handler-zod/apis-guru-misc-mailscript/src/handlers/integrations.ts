import { Hono } from 'hono'
import { getIntegrationsHandler, deleteIntegrationsIntegrationHandler } from '../routes'

export const integrationsHandler = new Hono()
  .get(
    '/integrations',
    getIntegrationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/integrations/:integration',
    deleteIntegrationsIntegrationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
