import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PayoutAccountHolderRequestSchema } from '../components'

export const payoutAccountHolderHandler = new Hono().post(
  '/payoutAccountHolder',
  tbValidator('json', PayoutAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
