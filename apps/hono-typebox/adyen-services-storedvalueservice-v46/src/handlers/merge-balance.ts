import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StoredValueBalanceMergeRequestSchema } from '../components'

export const mergeBalanceHandler = new Hono().post(
  '/mergeBalance',
  tbValidator('json', StoredValueBalanceMergeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
