import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SessionTokenCreateRequestSchema } from '../components'

export const sessionHandler = new Hono().post(
  '/session/token/create',
  sValidator('json', Schema.toStandardSchemaV1(SessionTokenCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
