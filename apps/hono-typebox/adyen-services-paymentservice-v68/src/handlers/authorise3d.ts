import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PaymentRequest3dSchema } from '../components'

export const authorise3dHandler = new Hono().post(
  '/authorise3d',
  tbValidator('json', PaymentRequest3dSchema),
  (c) => { throw new Error('Not implemented') },
)
