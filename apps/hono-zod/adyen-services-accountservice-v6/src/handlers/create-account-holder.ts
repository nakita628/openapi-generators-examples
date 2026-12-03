import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateAccountHolderRequestSchema } from '../components'

export const createAccountHolderHandler = new Hono().post(
  '/createAccountHolder',
  sValidator('json', CreateAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
