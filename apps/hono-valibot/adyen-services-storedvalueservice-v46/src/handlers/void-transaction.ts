import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StoredValueVoidRequestSchema } from '../components'

export const voidTransactionHandler = new Hono().post(
  '/voidTransaction',
  sValidator('json', StoredValueVoidRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
