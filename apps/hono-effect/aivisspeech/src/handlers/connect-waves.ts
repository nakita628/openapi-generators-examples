import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const connectWavesHandler = new Hono().post(
  '/connect_waves',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
  (c) => { throw new Error('Not implemented') },
)
