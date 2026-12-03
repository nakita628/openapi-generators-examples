import { Hono } from 'hono'
import { postDescribeConnectorEntityHandler } from '../routes'

export const describeConnectorEntityHandler = new Hono().post(
  '/describe-connector-entity',
  postDescribeConnectorEntityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
