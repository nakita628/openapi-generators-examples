import { Hono } from 'hono'
import { getDumpdataHandler } from '../routes'

export const dumpdataHandler = new Hono().get(
  '/dumpdata',
  getDumpdataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
