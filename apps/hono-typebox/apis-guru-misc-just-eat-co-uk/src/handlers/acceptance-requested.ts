import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AcceptanceRequestedSchema } from '../components'

export const acceptanceRequestedHandler = new Hono().post(
  '/acceptance-requested',
  tbValidator('json', AcceptanceRequestedSchema),
  (c) => { throw new Error('Not implemented') },
)
