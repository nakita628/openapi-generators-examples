import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EnableUserSchema } from '../components'

export const usernameAvailableHandler = new Hono().post(
  '/username-available',
  sValidator('json', Schema.toStandardSchemaV1(EnableUserSchema)),
  (c) => { throw new Error('Not implemented') },
)
