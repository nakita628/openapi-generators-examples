import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UpdateAccountHolderStateRequestSchema } from '../components'

export const updateAccountHolderStateHandler = new Hono().post(
  '/updateAccountHolderState',
  tbValidator('json', UpdateAccountHolderStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
