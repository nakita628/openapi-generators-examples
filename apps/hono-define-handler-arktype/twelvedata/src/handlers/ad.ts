import { Hono } from 'hono'
import { getAdHandler } from '../routes'

export const adHandler = new Hono().get(
  '/ad',
  getAdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
