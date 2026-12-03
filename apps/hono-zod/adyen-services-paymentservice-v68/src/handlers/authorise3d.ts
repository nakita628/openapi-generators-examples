import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PaymentRequest3dSchema } from '../components'

export const authorise3dHandler = new Hono().post(
  '/authorise3d',
  sValidator('json', PaymentRequest3dSchema),
  (c) => { throw new Error('Not implemented') },
)
