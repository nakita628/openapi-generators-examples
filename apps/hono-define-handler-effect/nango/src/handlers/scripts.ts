import { Hono } from 'hono'
import { getScriptsConfigHandler } from '../routes'

export const scriptsHandler = new Hono().get(
  '/scripts/config',
  getScriptsConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
