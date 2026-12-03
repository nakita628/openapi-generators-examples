import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputStringSchema } from '../components'

export const encodeStringHandler = new Hono().post(
  '/EncodeString',
  sValidator('json', Schema.toStandardSchemaV1(InputStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
