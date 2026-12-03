import { Hono } from 'hono'
import { getActionDescribeRegionsHandler, postActionDescribeRegionsHandler } from '../routes'

export const actionDescribeRegionsHandler = new Hono()
  .get(
    '/#Action=DescribeRegions',
    getActionDescribeRegionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeRegions',
    postActionDescribeRegionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
