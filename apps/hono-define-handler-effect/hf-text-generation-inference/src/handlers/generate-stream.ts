import { Hono } from 'hono'
import { postGenerateStreamHandler } from '../routes'

export const generateStreamHandler = new Hono().post(
  '/generate_stream',
  postGenerateStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
