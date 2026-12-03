import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccountHolderBalanceRequestSchema } from '../components'

export const accountHolderBalanceHandler = new Hono().post(
  '/accountHolderBalance',
  sValidator('json', AccountHolderBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
