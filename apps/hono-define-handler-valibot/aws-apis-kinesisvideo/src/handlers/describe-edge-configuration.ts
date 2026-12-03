import { Hono } from 'hono'
import { postDescribeEdgeConfigurationHandler } from '../routes'

export const describeEdgeConfigurationHandler = new Hono().post(
  '/describeEdgeConfiguration',
  postDescribeEdgeConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
