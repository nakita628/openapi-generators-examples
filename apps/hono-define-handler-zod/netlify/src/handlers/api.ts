import { Hono } from 'hono'
import { getApiV1SitesSiteIdEnvHandler } from '../routes'

export const apiHandler = new Hono().get(
  '/api/v1/sites/:site_id/env',
  getApiV1SitesSiteIdEnvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
