import { Hono } from 'hono'
import {
  getActionDescribeUpdateActionsHandler,
  postActionDescribeUpdateActionsHandler,
} from '../routes'

export const actionDescribeUpdateActionsHandler = new Hono()
  .get(
    '/#Action=DescribeUpdateActions',
    getActionDescribeUpdateActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeUpdateActions',
    postActionDescribeUpdateActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
