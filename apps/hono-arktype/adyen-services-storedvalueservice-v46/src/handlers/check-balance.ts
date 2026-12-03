import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StoredValueBalanceCheckRequestSchema } from '../components'

export const checkBalanceHandler = new Hono().post(
  '/checkBalance',
  sValidator('json', StoredValueBalanceCheckRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
