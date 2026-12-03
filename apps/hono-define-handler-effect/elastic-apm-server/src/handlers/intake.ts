import { Hono } from 'hono'
import {
  postIntakeV2EventsHandler,
  postIntakeV2RumEventsHandler,
  postIntakeV3RumEventsHandler,
} from '../routes'

export const intakeHandler = new Hono()
  .post(
    '/intake/v2/events',
    postIntakeV2EventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/intake/v2/rum/events',
    postIntakeV2RumEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/intake/v3/rum/events',
    postIntakeV3RumEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
