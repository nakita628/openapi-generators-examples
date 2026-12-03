import { Hono } from 'hono'
import { getMinHandler } from '../routes'

export const minHandler = new Hono().get(
  '/min',
  getMinHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
