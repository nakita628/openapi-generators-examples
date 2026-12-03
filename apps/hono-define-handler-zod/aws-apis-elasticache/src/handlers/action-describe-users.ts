import { Hono } from 'hono'
import { getActionDescribeUsersHandler, postActionDescribeUsersHandler } from '../routes'

export const actionDescribeUsersHandler = new Hono()
  .get(
    '/#Action=DescribeUsers',
    getActionDescribeUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeUsers',
    postActionDescribeUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
