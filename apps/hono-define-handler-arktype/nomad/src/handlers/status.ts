import { Hono } from 'hono'
import { getStatusLeaderHandler, getStatusPeersHandler } from '../routes'

export const statusHandler = new Hono()
  .get(
    '/status/leader',
    getStatusLeaderHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status/peers',
    getStatusPeersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
