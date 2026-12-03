import { Hono } from 'hono'
import { postCartScriptAddJsonHandler } from '../routes'

export const cartScriptAddJsonHandler = new Hono().post(
  '/cart.script.add.json',
  postCartScriptAddJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
