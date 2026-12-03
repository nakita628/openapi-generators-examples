import { Hono } from 'hono'
import { getConfigHandler } from '../routes'

export const configHandler = new Hono().get(
  '/config',
  getConfigHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
