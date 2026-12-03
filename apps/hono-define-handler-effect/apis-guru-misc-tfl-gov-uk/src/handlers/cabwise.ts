import { Hono } from 'hono'
import { getCabwiseSearchHandler } from '../routes'

export const cabwiseHandler = new Hono().get(
  '/Cabwise/search',
  getCabwiseSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
