import { Hono } from 'hono'
import { postDescribeConnectorsHandler } from '../routes'

export const describeConnectorsHandler = new Hono().post(
  '/describe-connectors',
  postDescribeConnectorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
