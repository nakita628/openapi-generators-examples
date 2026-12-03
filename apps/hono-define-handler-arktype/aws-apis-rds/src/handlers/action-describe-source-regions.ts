import { Hono } from 'hono'
import {
  getActionDescribeSourceRegionsHandler,
  postActionDescribeSourceRegionsHandler,
} from '../routes'

export const actionDescribeSourceRegionsHandler = new Hono()
  .get(
    '/#Action=DescribeSourceRegions',
    getActionDescribeSourceRegionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeSourceRegions',
    postActionDescribeSourceRegionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
