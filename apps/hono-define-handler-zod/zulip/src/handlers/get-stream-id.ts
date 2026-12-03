import { Hono } from 'hono'
import { getGetStreamIdHandler } from '../routes'

export const getStreamIdHandler = new Hono().get(
  '/get_stream_id',
  getGetStreamIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
