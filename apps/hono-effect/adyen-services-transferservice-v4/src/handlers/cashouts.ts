import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CashOutInfoSchema } from '../components'

export const cashoutsHandler = new Hono().post(
  '/cashouts',
  sValidator('json', Schema.toStandardSchemaV1(CashOutInfoSchema)),
  (c) => { throw new Error('Not implemented') },
)
