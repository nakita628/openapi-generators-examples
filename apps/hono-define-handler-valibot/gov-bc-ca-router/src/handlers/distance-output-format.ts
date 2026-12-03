import { Hono } from 'hono'
import { getDistanceOutputFormatHandler, postDistanceOutputFormatHandler } from '../routes'

export const distanceOutputFormatHandler = new Hono()
  .get(
    '/distance.:outputFormat',
    getDistanceOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/distance.:outputFormat',
    postDistanceOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
