import { Hono } from 'hono'
import { deleteCartScriptDeleteJsonHandler } from '../routes'

export const cartScriptDeleteJsonHandler = new Hono().delete(
  '/cart.script.delete.json',
  deleteCartScriptDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
