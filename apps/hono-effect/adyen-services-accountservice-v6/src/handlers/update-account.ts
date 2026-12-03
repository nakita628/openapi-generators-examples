import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateAccountRequestSchema } from '../components'

export const updateAccountHandler = new Hono().post(
  '/updateAccount',
  sValidator('json', Schema.toStandardSchemaV1(UpdateAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
