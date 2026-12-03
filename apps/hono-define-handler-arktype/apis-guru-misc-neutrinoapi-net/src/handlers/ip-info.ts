import { Hono } from 'hono'
import { getIpInfoHandler } from '../routes'

export const ipInfoHandler = new Hono().get(
  '/ip-info',
  getIpInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
