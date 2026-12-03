import { Hono } from 'hono'
import { getDbaasExternalIntegrationsServiceNameHandler } from '../routes'

export const dbaasExternalIntegrationsHandler = new Hono().get(
  '/dbaas-external-integrations/:service-name',
  getDbaasExternalIntegrationsServiceNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
