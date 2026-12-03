import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CustomerAddSchema } from '../components'

export const customerAddJsonHandler = new Hono().post(
  '/customer.add.json',
  sValidator('json', CustomerAddSchema),
  (c) => { throw new Error('Not implemented') },
)
