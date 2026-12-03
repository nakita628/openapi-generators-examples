import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AccountCartAddSchema } from '../components'

export const accountCartAddJsonHandler = new Hono().post(
  '/account.cart.add.json',
  sValidator('json', AccountCartAddSchema),
  (c) => { throw new Error('Not implemented') },
)
