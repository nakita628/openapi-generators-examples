import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateAccountRequestSchema } from '../components'

export const createAccountHandler = new Hono().post(
  '/createAccount',
  sValidator('json', Schema.toStandardSchemaV1(CreateAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
