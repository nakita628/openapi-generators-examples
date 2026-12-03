import { Hono } from 'hono'
import { getAccountMovementsHandler } from '../routes'

export const accountMovementsHandler = new Hono().get(
  '/account-movements',
  getAccountMovementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
