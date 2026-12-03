import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getStreamIdHandler = new Hono().get(
  '/get_stream_id',
  sValidator('query', type({ stream: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
