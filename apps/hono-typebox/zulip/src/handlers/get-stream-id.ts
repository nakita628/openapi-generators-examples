import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getStreamIdHandler = new Hono().get(
  '/get_stream_id',
  tbValidator('query', Type.Object({ stream: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
