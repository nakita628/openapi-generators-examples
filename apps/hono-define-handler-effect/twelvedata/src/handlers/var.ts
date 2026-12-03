import { Hono } from 'hono'
import { getVarHandler } from '../routes'

export const varHandler = new Hono().get(
  '/var',
  getVarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
