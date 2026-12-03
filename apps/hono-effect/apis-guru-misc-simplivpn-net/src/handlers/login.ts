import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserLoginSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('json', Schema.toStandardSchemaV1(UserLoginSchema)),
  (c) => { throw new Error('Not implemented') },
)
