import { Hono } from 'hono'
import { getActionDescribeImagesHandler, postActionDescribeImagesHandler } from '../routes'

export const actionDescribeImagesHandler = new Hono()
  .get(
    '/#Action=DescribeImages',
    getActionDescribeImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeImages',
    postActionDescribeImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
