import { Hono } from 'hono'
import { getOrgStackRegionsHandler } from '../routes'

export const orgStackRegionsHandler = new Hono().get(
  '/org-stack-regions',
  getOrgStackRegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
