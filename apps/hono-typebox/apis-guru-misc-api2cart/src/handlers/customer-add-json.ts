import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CustomerAddSchema } from '../components'

export const customerAddJsonHandler = new Hono().post(
  '/customer.add.json',
  tbValidator('json', CustomerAddSchema),
  (c) => { throw new Error('Not implemented') },
)
