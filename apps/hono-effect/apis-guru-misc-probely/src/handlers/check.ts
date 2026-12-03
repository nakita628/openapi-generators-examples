import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmailTokenSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ token: EmailTokenSchema }))),
  (c) => { throw new Error('Not implemented') },
)
