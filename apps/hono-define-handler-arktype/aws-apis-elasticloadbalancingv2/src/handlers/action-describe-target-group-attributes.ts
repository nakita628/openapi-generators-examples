import { Hono } from 'hono'
import {
  getActionDescribeTargetGroupAttributesHandler,
  postActionDescribeTargetGroupAttributesHandler,
} from '../routes'

export const actionDescribeTargetGroupAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeTargetGroupAttributes',
    getActionDescribeTargetGroupAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeTargetGroupAttributes',
    postActionDescribeTargetGroupAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
