import { Hono } from 'hono'
import { getRadAnalystIndexHandler } from '../routes'

export const radAnalystHandler = new Hono().get(
  '/rad-analyst/',
  getRadAnalystIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
