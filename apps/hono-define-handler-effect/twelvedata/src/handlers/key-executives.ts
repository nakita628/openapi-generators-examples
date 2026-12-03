import { Hono } from 'hono'
import { getKeyExecutivesHandler } from '../routes'

export const keyExecutivesHandler = new Hono().get(
  '/key_executives',
  getKeyExecutivesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
