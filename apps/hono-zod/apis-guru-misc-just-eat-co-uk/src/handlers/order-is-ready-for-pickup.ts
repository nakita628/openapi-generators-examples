import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ReadyForPickupSchema } from '../components'

export const orderIsReadyForPickupHandler = new Hono().put(
  '/order-is-ready-for-pickup',
  sValidator('json', ReadyForPickupSchema),
  (c) => { throw new Error('Not implemented') },
)
