import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UpdateAccountHolderRequestSchema } from '../components'

export const updateAccountHolderHandler = new Hono().post(
  '/updateAccountHolder',
  tbValidator('json', UpdateAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
