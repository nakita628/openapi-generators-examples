import { Hono } from 'hono'
import { getGetReplicationSetArnHandler } from '../routes'

export const getReplicationSetArnHandler = new Hono().get(
  '/getReplicationSet#arn',
  getGetReplicationSetArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
