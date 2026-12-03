import { Hono } from 'hono'
import { getDirectHoldersHandler } from '../routes'

export const directHoldersHandler = new Hono().get(
  '/direct_holders',
  getDirectHoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
