import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DisableUserSchema } from '../components'

export const disableUserHandler = new Hono().post(
  '/disable-user',
  sValidator('json', Schema.toStandardSchemaV1(DisableUserSchema)),
  (c) => { throw new Error('Not implemented') },
)
