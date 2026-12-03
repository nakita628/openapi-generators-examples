import { Hono } from 'hono'
import { getCciHandler } from '../routes'

export const cciHandler = new Hono().get(
  '/cci',
  getCciHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
