import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StoredValueVoidRequestSchema } from '../components'

export const voidTransactionHandler = new Hono().post(
  '/voidTransaction',
  tbValidator('json', StoredValueVoidRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
