import { Hono } from 'hono'
import { postGetReplicationConfigurationHandler } from '../routes'

export const getReplicationConfigurationHandler = new Hono().post(
  '/GetReplicationConfiguration',
  postGetReplicationConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
