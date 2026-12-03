import { Hono } from 'hono'
import { getCartPluginListJsonHandler } from '../routes'

export const cartPluginListJsonHandler = new Hono().get(
  '/cart.plugin.list.json',
  getCartPluginListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
