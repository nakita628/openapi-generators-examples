import { Hono } from 'hono'
import { getInterferenceHandler } from '../routes'

export const interferenceHandler = new Hono().get(
  '/interference',
  getInterferenceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
