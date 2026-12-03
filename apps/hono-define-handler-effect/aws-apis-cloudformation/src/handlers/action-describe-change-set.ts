import { Hono } from 'hono'
import { getActionDescribeChangeSetHandler, postActionDescribeChangeSetHandler } from '../routes'

export const actionDescribeChangeSetHandler = new Hono()
  .get(
    '/#Action=DescribeChangeSet',
    getActionDescribeChangeSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeChangeSet',
    postActionDescribeChangeSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
