import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const versionHandler = new Hono().get(
  '/:version',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
