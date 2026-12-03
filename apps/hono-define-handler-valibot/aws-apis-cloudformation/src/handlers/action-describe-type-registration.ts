import { Hono } from 'hono'
import {
  getActionDescribeTypeRegistrationHandler,
  postActionDescribeTypeRegistrationHandler,
} from '../routes'

export const actionDescribeTypeRegistrationHandler = new Hono()
  .get(
    '/#Action=DescribeTypeRegistration',
    getActionDescribeTypeRegistrationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTypeRegistration',
    postActionDescribeTypeRegistrationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
