import { Hono } from 'hono'
import { deleteCartDeleteJsonHandler } from '../routes'

export const cartDeleteJsonHandler = new Hono().delete(
  '/cart.delete.json',
  deleteCartDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
