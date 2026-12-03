import { Hono } from 'hono'
import { postDescribeConnectorProfilesHandler } from '../routes'

export const describeConnectorProfilesHandler = new Hono().post(
  '/describe-connector-profiles',
  postDescribeConnectorProfilesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
