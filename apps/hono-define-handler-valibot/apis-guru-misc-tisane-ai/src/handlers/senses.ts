import { Hono } from 'hono'
import { getSensesHandler } from '../routes'

export const sensesHandler = new Hono().get(
  '/senses',
  getSensesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
