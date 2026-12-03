import { Hono } from 'hono'
import { getResourcesHandler } from '../routes'

export const resourcesHandler = new Hono().get(
  '/resources',
  getResourcesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
