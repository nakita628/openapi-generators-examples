import { Hono } from 'hono'
import { getLinesHandler } from '../routes'

export const linesHandler = new Hono().get(
  '/lines',
  getLinesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
