import { Hono } from 'hono'
import { getDealItemHandler } from '../routes'

export const dealItemHandler = new Hono().get(
  '/deal_item',
  getDealItemHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
