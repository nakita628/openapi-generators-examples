import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PayoutAccountHolderRequestSchema } from '../components'

export const payoutAccountHolderHandler = new Hono().post(
  '/payoutAccountHolder',
  sValidator('json', PayoutAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
