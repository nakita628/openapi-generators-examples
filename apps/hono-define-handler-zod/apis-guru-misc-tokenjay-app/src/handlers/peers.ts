import { Hono } from 'hono'
import { getPeersListHandler } from '../routes'

export const peersHandler = new Hono().get(
  '/peers/list',
  getPeersListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
