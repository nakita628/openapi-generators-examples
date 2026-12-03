import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoredValueBalanceMergeRequestSchema } from '../components'

export const mergeBalanceHandler = new Hono().post(
  '/mergeBalance',
  sValidator('json', Schema.toStandardSchemaV1(StoredValueBalanceMergeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
