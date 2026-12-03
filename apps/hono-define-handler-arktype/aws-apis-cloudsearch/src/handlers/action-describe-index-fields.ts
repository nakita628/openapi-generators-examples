import { Hono } from 'hono'
import {
  getActionDescribeIndexFieldsHandler,
  postActionDescribeIndexFieldsHandler,
} from '../routes'

export const actionDescribeIndexFieldsHandler = new Hono()
  .get(
    '/#Action=DescribeIndexFields',
    getActionDescribeIndexFieldsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIndexFields',
    postActionDescribeIndexFieldsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
