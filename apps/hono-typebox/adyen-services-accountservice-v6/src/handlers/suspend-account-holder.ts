import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SuspendAccountHolderRequestSchema } from '../components'

export const suspendAccountHolderHandler = new Hono().post(
  '/suspendAccountHolder',
  tbValidator('json', SuspendAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
