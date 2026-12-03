import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DebitAccountHolderRequestSchema } from '../components'

export const debitAccountHolderHandler = new Hono().post(
  '/debitAccountHolder',
  tbValidator('json', DebitAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
