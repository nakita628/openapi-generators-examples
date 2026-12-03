import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PasswordUpdateContentSchema } from '../components'

export const passwordHandler = new Hono().post(
  '/password',
  sValidator('json', Schema.toStandardSchemaV1(PasswordUpdateContentSchema)),
  (c) => { throw new Error('Not implemented') },
)
