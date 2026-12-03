import { Hono } from 'hono'
import { postUpdateReplicationConfigurationHandler } from '../routes'

export const updateReplicationConfigurationHandler = new Hono().post(
  '/UpdateReplicationConfiguration',
  postUpdateReplicationConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
