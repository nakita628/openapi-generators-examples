import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UnSuspendAccountHolderRequestSchema } from '../components'

export const unSuspendAccountHolderHandler = new Hono().post(
  '/unSuspendAccountHolder',
  tbValidator('json', UnSuspendAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
