import { Hono } from 'hono'
import { postCreateReplicationSetHandler } from '../routes'

export const createReplicationSetHandler = new Hono().post(
  '/createReplicationSet',
  postCreateReplicationSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
