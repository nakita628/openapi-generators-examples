import { Hono } from 'hono'
import { getServerHandler } from '../routes'

export const serverHandler = new Hono().get(
  '/server',
  getServerHandler(async (c) => { throw new Error('Not implemented') }),
)
