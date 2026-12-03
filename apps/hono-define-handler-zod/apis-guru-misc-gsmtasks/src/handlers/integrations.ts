import { Hono } from 'hono'
import { postIntegrationsIndexHandler } from '../routes'

export const integrationsHandler = new Hono().post(
  '/integrations/',
  postIntegrationsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
)
