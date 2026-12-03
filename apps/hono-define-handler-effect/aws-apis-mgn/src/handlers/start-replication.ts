import { Hono } from 'hono'
import { postStartReplicationHandler } from '../routes'

export const startReplicationHandler = new Hono().post(
  '/StartReplication',
  postStartReplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
