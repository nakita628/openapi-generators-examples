import { Hono } from 'hono'
import { getResourcesNameHandler, getResourcesServiceServiceIdHandler } from '../routes'

export const resourcesHandler = new Hono()
  .get(
    '/resources/:name',
    getResourcesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/service/:serviceId',
    getResourcesServiceServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
