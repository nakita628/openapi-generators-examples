import { Hono } from 'hono'
import { getDatasetsHandler, getDatasetsEventsHandler, getDatasetsUriHandler } from '../routes'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    getDatasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/events',
    getDatasetsEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:uri',
    getDatasetsUriHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
