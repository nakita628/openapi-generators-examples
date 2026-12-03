import { Hono } from 'hono'
import { getEnterpriseHubsHandler } from '../routes'

export const enterpriseHubsHandler = new Hono().get(
  '/enterprise_hubs',
  getEnterpriseHubsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
