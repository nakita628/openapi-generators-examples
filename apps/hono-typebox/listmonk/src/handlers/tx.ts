import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TransactionalMessageSchema } from '../components'

export const txHandler = new Hono().post(
  '/tx',
  tbValidator('json', TransactionalMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
