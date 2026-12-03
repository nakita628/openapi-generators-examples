import { Hono } from 'hono'
import { getAggregateHandler, postAggregateHandler } from '../routes'

export const aggregateHandler = new Hono()
  .get(
    '/aggregate',
    getAggregateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/aggregate',
    postAggregateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
