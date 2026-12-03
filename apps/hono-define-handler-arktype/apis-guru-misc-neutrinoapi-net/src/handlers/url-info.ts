import { Hono } from 'hono'
import { getUrlInfoHandler } from '../routes'

export const urlInfoHandler = new Hono().get(
  '/url-info',
  getUrlInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
