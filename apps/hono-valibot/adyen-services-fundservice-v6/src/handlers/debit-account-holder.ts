import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DebitAccountHolderRequestSchema } from '../components'

export const debitAccountHolderHandler = new Hono().post(
  '/debitAccountHolder',
  sValidator('json', DebitAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
