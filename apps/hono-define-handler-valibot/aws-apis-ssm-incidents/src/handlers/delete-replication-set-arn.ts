import { Hono } from 'hono'
import { postDeleteReplicationSetArnHandler } from '../routes'

export const deleteReplicationSetArnHandler = new Hono().post(
  '/deleteReplicationSet#arn',
  postDeleteReplicationSetArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
