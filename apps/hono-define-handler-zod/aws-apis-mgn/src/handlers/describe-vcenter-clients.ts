import { Hono } from 'hono'
import { getDescribeVcenterClientsHandler } from '../routes'

export const describeVcenterClientsHandler = new Hono().get(
  '/DescribeVcenterClients',
  getDescribeVcenterClientsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
