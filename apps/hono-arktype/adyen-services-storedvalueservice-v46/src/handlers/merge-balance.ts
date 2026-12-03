import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StoredValueBalanceMergeRequestSchema } from '../components'

export const mergeBalanceHandler = new Hono().post(
  '/mergeBalance',
  sValidator('json', StoredValueBalanceMergeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
