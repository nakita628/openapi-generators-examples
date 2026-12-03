import { Hono } from 'hono'
import { getActionDescribeFleetsHandler, postActionDescribeFleetsHandler } from '../routes'

export const actionDescribeFleetsHandler = new Hono()
  .get(
    '/#Action=DescribeFleets',
    getActionDescribeFleetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeFleets',
    postActionDescribeFleetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
