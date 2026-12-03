import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AcceptanceRequestedSchema } from '../components'

export const acceptanceRequestedHandler = new Hono().post(
  '/acceptance-requested',
  sValidator('json', AcceptanceRequestedSchema),
  (c) => { throw new Error('Not implemented') },
)
