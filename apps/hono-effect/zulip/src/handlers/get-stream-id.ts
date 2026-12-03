import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getStreamIdHandler = new Hono().get(
  '/get_stream_id',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ stream: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
