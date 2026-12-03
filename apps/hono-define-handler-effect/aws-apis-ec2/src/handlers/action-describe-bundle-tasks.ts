import { Hono } from 'hono'
import {
  getActionDescribeBundleTasksHandler,
  postActionDescribeBundleTasksHandler,
} from '../routes'

export const actionDescribeBundleTasksHandler = new Hono()
  .get(
    '/#Action=DescribeBundleTasks',
    getActionDescribeBundleTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeBundleTasks',
    postActionDescribeBundleTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
