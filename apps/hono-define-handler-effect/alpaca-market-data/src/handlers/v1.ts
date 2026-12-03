import { Hono } from 'hono'
import { getV1CorporateActionsHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/corporate-actions',
  getV1CorporateActionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
