import { Hono } from 'hono'
import { getDirectDebitsHandler } from '../routes'

export const directDebitsHandler = new Hono().get(
  '/direct-debits',
  getDirectDebitsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
