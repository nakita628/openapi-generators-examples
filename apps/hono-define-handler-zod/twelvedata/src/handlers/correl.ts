import { Hono } from 'hono'
import { getCorrelHandler } from '../routes'

export const correlHandler = new Hono().get(
  '/correl',
  getCorrelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
