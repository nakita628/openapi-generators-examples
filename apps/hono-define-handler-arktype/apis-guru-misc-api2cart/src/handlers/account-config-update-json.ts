import { Hono } from 'hono'
import { putAccountConfigUpdateJsonHandler } from '../routes'

export const accountConfigUpdateJsonHandler = new Hono().put(
  '/account.config.update.json',
  putAccountConfigUpdateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
