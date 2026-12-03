import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getStreamIdHandler = new Hono().get(
  '/get_stream_id',
  sValidator('query', v.object({ stream: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
