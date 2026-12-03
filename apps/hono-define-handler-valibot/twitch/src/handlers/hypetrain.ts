import { Hono } from 'hono'
import { getHypetrainStatusHandler } from '../routes'

export const hypetrainHandler = new Hono().get(
  '/hypetrain/status',
  getHypetrainStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
