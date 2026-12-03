import { Hono } from 'hono'
import { getCartScriptListJsonHandler } from '../routes'

export const cartScriptListJsonHandler = new Hono().get(
  '/cart.script.list.json',
  getCartScriptListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
