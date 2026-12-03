import { Hono } from 'hono'
import { postDescribeConnectorHandler } from '../routes'

export const describeConnectorHandler = new Hono().post(
  '/describe-connector',
  postDescribeConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
