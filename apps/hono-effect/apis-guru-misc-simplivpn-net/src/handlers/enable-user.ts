import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EnableUserSchema } from '../components'

export const enableUserHandler = new Hono().post(
  '/enable-user',
  sValidator('json', Schema.toStandardSchemaV1(EnableUserSchema)),
  (c) => { throw new Error('Not implemented') },
)
