import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ReadyForPickupSchema } from '../components'

export const orderIsReadyForPickupHandler = new Hono().put(
  '/order-is-ready-for-pickup',
  tbValidator('json', ReadyForPickupSchema),
  (c) => { throw new Error('Not implemented') },
)
