import { Hono } from 'hono'
import { getSearchFormatHandler } from '../routes'

export const searchHandler = new Hono().get(
  '/search/:format',
  getSearchFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
