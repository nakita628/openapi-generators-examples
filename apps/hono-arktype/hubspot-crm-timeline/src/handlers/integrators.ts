import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  AppEventOccurrenceSchema,
  BatchInputAppEventOccurrenceSchema,
  ExternalAppEventResolutionRequestSchema,
} from '../components'

export const integratorsHandler = new Hono()
  .post(
    '/integrators/timeline/2026-09/events',
    sValidator('json', AppEventOccurrenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrators/timeline/2026-09/events/batch',
    sValidator('json', BatchInputAppEventOccurrenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrators/timeline/2026-09/types/projects',
    sValidator('json', ExternalAppEventResolutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
