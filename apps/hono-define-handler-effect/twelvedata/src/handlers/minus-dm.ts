import { Hono } from 'hono'
import { getMinusDmHandler } from '../routes'

export const minusDmHandler = new Hono().get(
  '/minus_dm',
  getMinusDmHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
