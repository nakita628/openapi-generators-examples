import { Hono } from 'hono'
import { postCreateStreamHandler } from '../routes'

export const createStreamHandler = new Hono().post(
  '/createStream',
  postCreateStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
