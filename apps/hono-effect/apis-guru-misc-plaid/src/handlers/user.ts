import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserCreateRequestSchema } from '../components'

export const userHandler = new Hono().post(
  '/user/create',
  sValidator('json', Schema.toStandardSchemaV1(UserCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
