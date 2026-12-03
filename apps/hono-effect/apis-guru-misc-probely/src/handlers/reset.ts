import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UsernameSchema } from '../components'

export const resetHandler = new Hono().post(
  '/reset/',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ email: UsernameSchema }))),
  (c) => { throw new Error('Not implemented') },
)
