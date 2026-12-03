import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SuspendAccountHolderRequestSchema } from '../components'

export const suspendAccountHolderHandler = new Hono().post(
  '/suspendAccountHolder',
  sValidator('json', SuspendAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
