import { Hono } from 'hono'
import { postListStreamsHandler } from '../routes'

export const listStreamsHandler = new Hono().post(
  '/listStreams',
  postListStreamsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
