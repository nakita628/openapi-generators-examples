import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DonationRequestSchema } from '../components'

export const donateHandler = new Hono().post(
  '/donate',
  sValidator('json', DonationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
