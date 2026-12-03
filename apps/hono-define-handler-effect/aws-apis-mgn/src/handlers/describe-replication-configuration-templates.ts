import { Hono } from 'hono'
import { postDescribeReplicationConfigurationTemplatesHandler } from '../routes'

export const describeReplicationConfigurationTemplatesHandler = new Hono().post(
  '/DescribeReplicationConfigurationTemplates',
  postDescribeReplicationConfigurationTemplatesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
