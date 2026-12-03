import { Hono } from 'hono'
import { getQueryCostHandler, postQueryCostHandler } from '../routes'

export const queryCostHandler = new Hono()
  .get(
    '/query_cost',
    getQueryCostHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/query_cost',
    postQueryCostHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
