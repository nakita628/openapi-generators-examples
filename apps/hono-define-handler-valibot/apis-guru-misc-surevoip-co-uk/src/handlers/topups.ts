import { Hono } from 'hono'
import { getTopupsHandler } from '../routes'

export const topupsHandler = new Hono().get(
  '/topups',
  getTopupsHandler(async (c) => { throw new Error('Not implemented') }),
)
