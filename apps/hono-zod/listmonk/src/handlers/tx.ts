import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TransactionalMessageSchema } from '../components'

export const txHandler = new Hono().post(
  '/tx',
  sValidator('json', TransactionalMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
