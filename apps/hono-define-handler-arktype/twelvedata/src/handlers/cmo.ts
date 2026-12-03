import { Hono } from 'hono'
import { getCmoHandler } from '../routes'

export const cmoHandler = new Hono().get(
  '/cmo',
  getCmoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
