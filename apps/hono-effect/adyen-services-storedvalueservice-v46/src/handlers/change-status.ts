import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoredValueStatusChangeRequestSchema } from '../components'

export const changeStatusHandler = new Hono().post(
  '/changeStatus',
  sValidator('json', Schema.toStandardSchemaV1(StoredValueStatusChangeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
