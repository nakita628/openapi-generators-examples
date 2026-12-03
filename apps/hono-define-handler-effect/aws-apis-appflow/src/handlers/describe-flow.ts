import { Hono } from 'hono'
import { postDescribeFlowHandler } from '../routes'

export const describeFlowHandler = new Hono().post(
  '/describe-flow',
  postDescribeFlowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
