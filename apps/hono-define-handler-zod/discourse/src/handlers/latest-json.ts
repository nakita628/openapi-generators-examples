import { Hono } from 'hono'
import { getLatestJsonHandler } from '../routes'

export const latestJsonHandler = new Hono().get(
  '/latest.json',
  getLatestJsonHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
