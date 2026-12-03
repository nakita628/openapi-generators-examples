import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getStreamIdHandler = new Hono().get(
  '/get_stream_id',
  sValidator('query', z.object({ stream: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
