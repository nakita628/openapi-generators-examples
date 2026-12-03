import { Hono } from 'hono'
import { postUpdateSourceServerReplicationTypeHandler } from '../routes'

export const updateSourceServerReplicationTypeHandler = new Hono().post(
  '/UpdateSourceServerReplicationType',
  postUpdateSourceServerReplicationTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
