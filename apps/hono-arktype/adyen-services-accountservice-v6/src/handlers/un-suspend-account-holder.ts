import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UnSuspendAccountHolderRequestSchema } from '../components'

export const unSuspendAccountHolderHandler = new Hono().post(
  '/unSuspendAccountHolder',
  sValidator('json', UnSuspendAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
