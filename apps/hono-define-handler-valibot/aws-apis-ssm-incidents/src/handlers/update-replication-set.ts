import { Hono } from 'hono'
import { postUpdateReplicationSetHandler } from '../routes'

export const updateReplicationSetHandler = new Hono().post(
  '/updateReplicationSet',
  postUpdateReplicationSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
