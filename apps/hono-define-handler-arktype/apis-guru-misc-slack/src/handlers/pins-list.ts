import { Hono } from 'hono'
import { getPinsListHandler } from '../routes'

export const pinsListHandler = new Hono().get(
  '/pins.list',
  getPinsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
