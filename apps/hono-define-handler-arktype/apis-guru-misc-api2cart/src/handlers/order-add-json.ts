import { Hono } from 'hono'
import { postOrderAddJsonHandler } from '../routes'

export const orderAddJsonHandler = new Hono().post(
  '/order.add.json',
  postOrderAddJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
