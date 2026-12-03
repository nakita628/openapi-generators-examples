import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { NotifyShopperRequestSchema } from '../components'

export const notifyShopperHandler = new Hono().post(
  '/notifyShopper',
  sValidator('json', NotifyShopperRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
