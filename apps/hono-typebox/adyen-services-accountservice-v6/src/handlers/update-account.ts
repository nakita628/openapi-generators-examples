import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UpdateAccountRequestSchema } from '../components'

export const updateAccountHandler = new Hono().post(
  '/updateAccount',
  tbValidator('json', UpdateAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
