import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UpdateAccountHolderRequestSchema } from '../components'

export const updateAccountHolderHandler = new Hono().post(
  '/updateAccountHolder',
  sValidator('json', UpdateAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
