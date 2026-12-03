import { Hono } from 'hono'
import {
  getActionDescribeStackResourceDriftsHandler,
  postActionDescribeStackResourceDriftsHandler,
} from '../routes'

export const actionDescribeStackResourceDriftsHandler = new Hono()
  .get(
    '/#Action=DescribeStackResourceDrifts',
    getActionDescribeStackResourceDriftsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeStackResourceDrifts',
    postActionDescribeStackResourceDriftsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
