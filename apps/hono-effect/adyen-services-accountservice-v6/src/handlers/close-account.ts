import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CloseAccountRequestSchema } from '../components'

export const closeAccountHandler = new Hono().post(
  '/closeAccount',
  sValidator('json', Schema.toStandardSchemaV1(CloseAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
