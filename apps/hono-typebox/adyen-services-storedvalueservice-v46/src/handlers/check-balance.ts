import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StoredValueBalanceCheckRequestSchema } from '../components'

export const checkBalanceHandler = new Hono().post(
  '/checkBalance',
  tbValidator('json', StoredValueBalanceCheckRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
