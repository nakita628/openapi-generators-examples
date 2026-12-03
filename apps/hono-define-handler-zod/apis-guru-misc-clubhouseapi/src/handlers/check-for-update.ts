import { Hono } from 'hono'
import { getCheckForUpdateHandler } from '../routes'

export const checkForUpdateHandler = new Hono().get(
  '/check_for_update',
  getCheckForUpdateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
