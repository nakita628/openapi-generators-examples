import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const startPhoneNumberAuthHandler = new Hono().post(
  '/start_phone_number_auth',
  sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
