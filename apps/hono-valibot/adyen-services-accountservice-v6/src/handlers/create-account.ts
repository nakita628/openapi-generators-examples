import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateAccountRequestSchema } from '../components'

export const createAccountHandler = new Hono().post(
  '/createAccount',
  sValidator('json', CreateAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
