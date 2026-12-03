import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  AppEventOccurrenceSchema,
  BatchInputAppEventOccurrenceSchema,
  ExternalAppEventResolutionRequestSchema,
} from '../components'

export const integratorsHandler = new Hono()
  .post(
    '/integrators/timeline/2026-09/events',
    tbValidator('json', AppEventOccurrenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrators/timeline/2026-09/events/batch',
    tbValidator('json', BatchInputAppEventOccurrenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrators/timeline/2026-09/types/projects',
    tbValidator('json', ExternalAppEventResolutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
