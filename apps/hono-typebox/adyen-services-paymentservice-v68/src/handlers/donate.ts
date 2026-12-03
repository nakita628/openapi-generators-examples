import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DonationRequestSchema } from '../components'

export const donateHandler = new Hono().post(
  '/donate',
  tbValidator('json', DonationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
