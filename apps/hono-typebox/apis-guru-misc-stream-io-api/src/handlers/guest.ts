import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GuestRequestSchema } from '../components'

export const guestHandler = new Hono().post(
  '/guest',
  tbValidator('json', GuestRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
