import { Hono } from 'hono'
import { getMotdHandler } from '../routes'

export const motdHandler = new Hono().get(
  '/motd',
  getMotdHandler(async (c) => { throw new Error('Not implemented') }),
)
