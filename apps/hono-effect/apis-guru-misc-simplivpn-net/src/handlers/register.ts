import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RegisterSchema } from '../components'

export const registerHandler = new Hono().post(
  '/register',
  sValidator('json', Schema.toStandardSchemaV1(RegisterSchema)),
  (c) => { throw new Error('Not implemented') },
)
