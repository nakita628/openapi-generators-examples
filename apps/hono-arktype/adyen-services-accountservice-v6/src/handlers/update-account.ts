import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UpdateAccountRequestSchema } from '../components'

export const updateAccountHandler = new Hono().post(
  '/updateAccount',
  sValidator('json', UpdateAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
