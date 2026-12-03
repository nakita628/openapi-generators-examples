import { Hono } from 'hono'
import { getServersHandler } from '../routes'

export const serversHandler = new Hono().get(
  '/servers',
  getServersHandler(async (c) => { throw new Error('Not implemented') }),
)
