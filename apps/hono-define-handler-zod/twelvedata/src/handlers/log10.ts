import { Hono } from 'hono'
import { getLog10Handler } from '../routes'

export const log10Handler = new Hono().get(
  '/log10',
  getLog10Handler(async (c, { query }) => { throw new Error('Not implemented') }),
)
