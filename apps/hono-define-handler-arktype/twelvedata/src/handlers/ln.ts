import { Hono } from 'hono'
import { getLnHandler } from '../routes'

export const lnHandler = new Hono().get(
  '/ln',
  getLnHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
