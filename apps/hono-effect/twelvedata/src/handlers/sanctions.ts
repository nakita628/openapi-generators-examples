import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SourceEnumSchema } from '../components'

export const sanctionsHandler = new Hono().get(
  '/sanctions/:source',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ source: SourceEnumSchema }))),
  (c) => { throw new Error('Not implemented') },
)
