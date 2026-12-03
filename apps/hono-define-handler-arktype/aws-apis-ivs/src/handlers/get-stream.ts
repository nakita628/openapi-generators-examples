import { Hono } from 'hono'
import { postGetStreamHandler } from '../routes'

export const getStreamHandler = new Hono().post(
  '/GetStream',
  postGetStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
