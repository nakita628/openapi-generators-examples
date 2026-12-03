import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PaymentRequest3ds2Schema } from '../components'

export const authorise3ds2Handler = new Hono().post(
  '/authorise3ds2',
  tbValidator('json', PaymentRequest3ds2Schema),
  (c) => { throw new Error('Not implemented') },
)
