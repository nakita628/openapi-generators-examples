import { Hono } from 'hono'
import { getQueryRangeCostHandler, postQueryRangeCostHandler } from '../routes'

export const queryRangeCostHandler = new Hono()
  .get(
    '/query_range_cost',
    getQueryRangeCostHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/query_range_cost',
    postQueryRangeCostHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
