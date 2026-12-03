import { Hono } from 'hono'
import {
  getActionDescribeDBEngineVersionsHandler,
  postActionDescribeDBEngineVersionsHandler,
} from '../routes'

export const actionDescribeDbEngineVersionsHandler = new Hono()
  .get(
    '/#Action=DescribeDBEngineVersions',
    getActionDescribeDBEngineVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeDBEngineVersions',
    postActionDescribeDBEngineVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
