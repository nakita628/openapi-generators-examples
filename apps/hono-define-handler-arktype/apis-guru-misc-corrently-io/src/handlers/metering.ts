import { Hono } from 'hono'
import { getMeteringReadingHandler, postMeteringReadingHandler } from '../routes'

export const meteringHandler = new Hono()
  .get(
    '/metering/reading',
    getMeteringReadingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metering/reading',
    postMeteringReadingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
