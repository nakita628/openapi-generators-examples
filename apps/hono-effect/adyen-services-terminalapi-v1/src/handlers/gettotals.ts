import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetTotalsRequestSchema } from '../components'

export const gettotalsHandler = new Hono().post(
  '/gettotals',
  sValidator('json', Schema.toStandardSchemaV1(GetTotalsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
