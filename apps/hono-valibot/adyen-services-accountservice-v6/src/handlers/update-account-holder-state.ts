import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UpdateAccountHolderStateRequestSchema } from '../components'

export const updateAccountHolderStateHandler = new Hono().post(
  '/updateAccountHolderState',
  sValidator('json', UpdateAccountHolderStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
