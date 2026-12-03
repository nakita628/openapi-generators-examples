import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AuthGetRequestSchema } from '../components'

export const authHandler = new Hono().post(
  '/auth/get',
  sValidator('json', Schema.toStandardSchemaV1(AuthGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
