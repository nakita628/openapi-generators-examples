import { Hono } from 'hono'
import { getJurisdictiongeographyHandler } from '../routes'

export const jurisdictiongeographyHandler = new Hono().get(
  '/jurisdictiongeography',
  getJurisdictiongeographyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
