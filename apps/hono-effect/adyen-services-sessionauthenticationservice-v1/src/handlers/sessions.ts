import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthenticationSessionRequestSchema } from '../components'

export const sessionsHandler = new Hono().post(
  '/sessions',
  sValidator('json', Schema.toStandardSchemaV1(AuthenticationSessionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
