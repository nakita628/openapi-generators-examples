import { Hono } from 'hono'
import { postDescribeSourceServersHandler } from '../routes'

export const describeSourceServersHandler = new Hono().post(
  '/DescribeSourceServers',
  postDescribeSourceServersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
