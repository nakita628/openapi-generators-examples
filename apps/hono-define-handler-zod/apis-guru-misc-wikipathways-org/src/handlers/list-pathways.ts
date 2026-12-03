import { Hono } from 'hono'
import { getListPathwaysHandler } from '../routes'

export const listPathwaysHandler = new Hono().get(
  '/listPathways',
  getListPathwaysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
