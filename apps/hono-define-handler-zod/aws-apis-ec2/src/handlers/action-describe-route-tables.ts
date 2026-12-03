import { Hono } from 'hono'
import {
  getActionDescribeRouteTablesHandler,
  postActionDescribeRouteTablesHandler,
} from '../routes'

export const actionDescribeRouteTablesHandler = new Hono()
  .get(
    '/#Action=DescribeRouteTables',
    getActionDescribeRouteTablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeRouteTables',
    postActionDescribeRouteTablesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
