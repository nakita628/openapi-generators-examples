import { Hono } from 'hono'
import { getBasicFormatHandler } from '../routes'

export const basicHandler = new Hono().get(
  '/basic/:format',
  getBasicFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
