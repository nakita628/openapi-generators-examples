import { Hono } from 'hono'
import { postUpdateStreamHandler } from '../routes'

export const updateStreamHandler = new Hono().post(
  '/updateStream',
  postUpdateStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
