import { Hono } from 'hono'
import { postIntegrationsHandler } from '../routes'

export const integrationsHandler = new Hono().post(
  '/integrations',
  postIntegrationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
