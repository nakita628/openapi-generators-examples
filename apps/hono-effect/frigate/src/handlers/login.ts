import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AppPostLoginBodySchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('json', Schema.toStandardSchemaV1(AppPostLoginBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
