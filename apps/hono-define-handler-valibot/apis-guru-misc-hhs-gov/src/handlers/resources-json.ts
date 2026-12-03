import { Hono } from 'hono'
import { getResourcesJsonHandler } from '../routes'

export const resourcesJsonHandler = new Hono().get(
  '/resources.json',
  getResourcesJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
