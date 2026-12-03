import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccountHolderBalanceRequestSchema } from '../components'

export const accountHolderBalanceHandler = new Hono().post(
  '/accountHolderBalance',
  tbValidator('json', AccountHolderBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
