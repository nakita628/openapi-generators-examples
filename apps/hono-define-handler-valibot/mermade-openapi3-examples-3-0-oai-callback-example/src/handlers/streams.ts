import { Hono } from 'hono'
import { postStreamsHandler } from '../routes'

export const streamsHandler = new Hono().post(
  '/streams',
  postStreamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
