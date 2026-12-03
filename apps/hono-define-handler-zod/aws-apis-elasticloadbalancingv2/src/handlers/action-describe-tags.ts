import { Hono } from 'hono'
import { getActionDescribeTagsHandler, postActionDescribeTagsHandler } from '../routes'

export const actionDescribeTagsHandler = new Hono()
  .get(
    '/#Action=DescribeTags',
    getActionDescribeTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTags',
    postActionDescribeTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
