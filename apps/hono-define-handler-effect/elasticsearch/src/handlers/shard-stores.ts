import { Hono } from 'hono'
import { getShardStoresHandler } from '../routes'

export const shardStoresHandler = new Hono().get(
  '/_shard_stores',
  getShardStoresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
