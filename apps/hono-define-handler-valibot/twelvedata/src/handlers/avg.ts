import { Hono } from 'hono'
import { getAvgHandler } from '../routes'

export const avgHandler = new Hono().get(
  '/avg',
  getAvgHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
