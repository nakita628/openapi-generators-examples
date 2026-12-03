import { Hono } from 'hono'
import { getFlagsHandler } from '../routes'

export const flagsHandler = new Hono().get(
  '/flags',
  getFlagsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
