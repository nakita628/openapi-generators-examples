import { Hono } from 'hono'
import {
  getActionDescribeServiceUpdatesHandler,
  postActionDescribeServiceUpdatesHandler,
} from '../routes'

export const actionDescribeServiceUpdatesHandler = new Hono()
  .get(
    '/#Action=DescribeServiceUpdates',
    getActionDescribeServiceUpdatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeServiceUpdates',
    postActionDescribeServiceUpdatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
