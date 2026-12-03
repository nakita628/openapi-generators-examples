import { Hono } from 'hono'
import { getBotsInfoHandler } from '../routes'

export const botsInfoHandler = new Hono().get(
  '/bots.info',
  getBotsInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
