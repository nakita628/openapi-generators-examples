import { Hono } from 'hono'
import { getIntegrationsTokenHandler } from '../routes'

export const integrationsHandler = new Hono().get(
  '/integrations/token',
  getIntegrationsTokenHandler(async (c) => { throw new Error('Not implemented') }),
)
