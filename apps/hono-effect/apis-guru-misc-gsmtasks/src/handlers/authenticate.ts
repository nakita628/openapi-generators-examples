import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthTokenSchema } from '../components'

export const authenticateHandler = new Hono().post(
  '/authenticate/',
  sValidator('json', Schema.toStandardSchemaV1(AuthTokenSchema)),
  sValidator('form', Schema.toStandardSchemaV1(AuthTokenSchema)),
  (c) => { throw new Error('Not implemented') },
)
