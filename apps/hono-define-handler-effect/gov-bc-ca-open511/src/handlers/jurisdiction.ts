import { Hono } from 'hono'
import { getJurisdictionHandler } from '../routes'

export const jurisdictionHandler = new Hono().get(
  '/jurisdiction',
  getJurisdictionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
