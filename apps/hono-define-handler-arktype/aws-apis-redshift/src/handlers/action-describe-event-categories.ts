import { Hono } from 'hono'
import {
  getActionDescribeEventCategoriesHandler,
  postActionDescribeEventCategoriesHandler,
} from '../routes'

export const actionDescribeEventCategoriesHandler = new Hono()
  .get(
    '/#Action=DescribeEventCategories',
    getActionDescribeEventCategoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeEventCategories',
    postActionDescribeEventCategoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
