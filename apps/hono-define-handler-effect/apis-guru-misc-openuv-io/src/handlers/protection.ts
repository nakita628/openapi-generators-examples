import { Hono } from 'hono'
import { getProtectionHandler } from '../routes'

export const protectionHandler = new Hono().get(
  '/protection',
  getProtectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
