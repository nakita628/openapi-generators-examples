import { Hono } from 'hono'
import { postUntagStreamHandler } from '../routes'

export const untagStreamHandler = new Hono().post(
  '/untagStream',
  postUntagStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
