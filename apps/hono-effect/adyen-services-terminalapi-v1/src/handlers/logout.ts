import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LogoutRequestSchema } from '../components'

export const logoutHandler = new Hono().post(
  '/logout',
  sValidator('json', Schema.toStandardSchemaV1(LogoutRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
