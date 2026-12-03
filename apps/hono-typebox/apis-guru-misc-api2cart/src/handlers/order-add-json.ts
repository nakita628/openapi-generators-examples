import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OrderAddSchema } from '../components'

export const orderAddJsonHandler = new Hono().post(
  '/order.add.json',
  tbValidator('json', OrderAddSchema),
  (c) => { throw new Error('Not implemented') },
)
