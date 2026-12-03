import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccountCartAddSchema } from '../components'

export const accountCartAddJsonHandler = new Hono().post(
  '/account.cart.add.json',
  tbValidator('json', AccountCartAddSchema),
  (c) => { throw new Error('Not implemented') },
)
