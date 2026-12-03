import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LiabilitiesGetRequestSchema } from '../components'

export const liabilitiesHandler = new Hono().post(
  '/liabilities/get',
  sValidator('json', Schema.toStandardSchemaV1(LiabilitiesGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
