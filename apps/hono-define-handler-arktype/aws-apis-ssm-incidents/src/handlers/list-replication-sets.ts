import { Hono } from 'hono'
import { postListReplicationSetsHandler } from '../routes'

export const listReplicationSetsHandler = new Hono().post(
  '/listReplicationSets',
  postListReplicationSetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
