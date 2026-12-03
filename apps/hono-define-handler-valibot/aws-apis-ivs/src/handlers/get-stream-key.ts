import { Hono } from 'hono'
import { postGetStreamKeyHandler } from '../routes'

export const getStreamKeyHandler = new Hono().post(
  '/GetStreamKey',
  postGetStreamKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
