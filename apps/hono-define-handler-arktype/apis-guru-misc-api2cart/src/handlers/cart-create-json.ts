import { Hono } from 'hono'
import { postCartCreateJsonHandler } from '../routes'

export const cartCreateJsonHandler = new Hono().post(
  '/cart.create.json',
  postCartCreateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
