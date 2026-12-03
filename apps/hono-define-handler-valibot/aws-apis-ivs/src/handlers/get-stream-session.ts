import { Hono } from 'hono'
import { postGetStreamSessionHandler } from '../routes'

export const getStreamSessionHandler = new Hono().post(
  '/GetStreamSession',
  postGetStreamSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
