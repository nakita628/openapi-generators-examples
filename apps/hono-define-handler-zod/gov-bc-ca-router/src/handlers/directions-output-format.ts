import { Hono } from 'hono'
import { getDirectionsOutputFormatHandler, postDirectionsOutputFormatHandler } from '../routes'

export const directionsOutputFormatHandler = new Hono()
  .get(
    '/directions.:outputFormat',
    getDirectionsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/directions.:outputFormat',
    postDirectionsOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
