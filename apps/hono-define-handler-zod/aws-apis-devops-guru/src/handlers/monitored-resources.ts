import { Hono } from 'hono'
import { postMonitoredResourcesHandler } from '../routes'

export const monitoredResourcesHandler = new Hono().post(
  '/monitoredResources',
  postMonitoredResourcesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
