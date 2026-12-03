import { Hono } from 'hono'
import { postDeleteStreamHandler } from '../routes'

export const deleteStreamHandler = new Hono().post(
  '/deleteStream',
  postDeleteStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
