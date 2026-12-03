import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateAccountHolderRequestSchema } from '../components'

export const createAccountHolderHandler = new Hono().post(
  '/createAccountHolder',
  tbValidator('json', CreateAccountHolderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
