import { Hono } from 'hono'
import { postStopStreamHandler } from '../routes'

export const stopStreamHandler = new Hono().post(
  '/StopStream',
  postStopStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
