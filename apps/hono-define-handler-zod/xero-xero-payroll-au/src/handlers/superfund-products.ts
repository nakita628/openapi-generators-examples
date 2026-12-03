import { Hono } from 'hono'
import { getSuperfundProductsHandler } from '../routes'

export const superfundProductsHandler = new Hono().get(
  '/SuperfundProducts',
  getSuperfundProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
