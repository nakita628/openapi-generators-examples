import { Hono } from 'hono'
import {
  getActionDescribeConversionTasksHandler,
  postActionDescribeConversionTasksHandler,
} from '../routes'

export const actionDescribeConversionTasksHandler = new Hono()
  .get(
    '/#Action=DescribeConversionTasks',
    getActionDescribeConversionTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeConversionTasks',
    postActionDescribeConversionTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
