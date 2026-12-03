import { Hono } from 'hono'
import { getMinusDiHandler } from '../routes'

export const minusDiHandler = new Hono().get(
  '/minus_di',
  getMinusDiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
