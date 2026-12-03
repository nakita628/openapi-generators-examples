import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const triggersHandler = new Hono().get(
  '/triggers/status/:camera_name',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
