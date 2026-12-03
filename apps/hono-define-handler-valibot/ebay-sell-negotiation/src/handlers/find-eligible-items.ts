import { Hono } from 'hono'
import { getFindEligibleItemsHandler } from '../routes'

export const findEligibleItemsHandler = new Hono().get(
  '/find_eligible_items',
  getFindEligibleItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
