import { Hono } from 'hono'
import { getFindInteractionsHandler } from '../routes'

export const findInteractionsHandler = new Hono().get(
  '/findInteractions',
  getFindInteractionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
