import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GuestRequestSchema } from '../components'

export const guestHandler = new Hono().post(
  '/guest',
  sValidator('json', GuestRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
