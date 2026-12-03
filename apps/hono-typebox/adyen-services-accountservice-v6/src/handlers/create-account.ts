import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateAccountRequestSchema } from '../components'

export const createAccountHandler = new Hono().post(
  '/createAccount',
  tbValidator('json', CreateAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
