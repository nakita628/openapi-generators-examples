import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ConsentEventsGetRequestSchema } from '../components'

export const consentHandler = new Hono().post(
  '/consent/events/get',
  tbValidator('json', ConsentEventsGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
