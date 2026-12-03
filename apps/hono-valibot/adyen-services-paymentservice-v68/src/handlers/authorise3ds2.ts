import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PaymentRequest3ds2Schema } from '../components'

export const authorise3ds2Handler = new Hono().post(
  '/authorise3ds2',
  sValidator('json', PaymentRequest3ds2Schema),
  (c) => { throw new Error('Not implemented') },
)
