import { Hono } from 'hono'
import {
  getActionDescribeStackInstanceHandler,
  postActionDescribeStackInstanceHandler,
} from '../routes'

export const actionDescribeStackInstanceHandler = new Hono()
  .get(
    '/#Action=DescribeStackInstance',
    getActionDescribeStackInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStackInstance',
    postActionDescribeStackInstanceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
