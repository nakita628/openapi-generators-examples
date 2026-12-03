import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ConsentEventsGetRequestSchema } from '../components'

export const consentHandler = new Hono().post(
  '/consent/events/get',
  sValidator('json', ConsentEventsGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
