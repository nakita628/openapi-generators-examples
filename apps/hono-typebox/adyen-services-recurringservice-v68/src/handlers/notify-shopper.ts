import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { NotifyShopperRequestSchema } from '../components'

export const notifyShopperHandler = new Hono().post(
  '/notifyShopper',
  tbValidator('json', NotifyShopperRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
