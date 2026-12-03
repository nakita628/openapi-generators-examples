import { Hono } from 'hono'
import { getBopHandler } from '../routes'

export const bopHandler = new Hono().get(
  '/bop',
  getBopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
