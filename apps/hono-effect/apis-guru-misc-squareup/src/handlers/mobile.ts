import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateMobileAuthorizationCodeRequestSchema } from '../components'

export const mobileHandler = new Hono().post(
  '/mobile/authorization-code',
  sValidator('json', Schema.toStandardSchemaV1(CreateMobileAuthorizationCodeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
