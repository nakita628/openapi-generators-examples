import { Hono } from 'hono'
import {
  getActionDescribeScheduledActionsHandler,
  postActionDescribeScheduledActionsHandler,
} from '../routes'

export const actionDescribeScheduledActionsHandler = new Hono()
  .get(
    '/#Action=DescribeScheduledActions',
    getActionDescribeScheduledActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeScheduledActions',
    postActionDescribeScheduledActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
