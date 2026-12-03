import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AppEventOccurrenceSchema,
  BatchInputAppEventOccurrenceSchema,
  ExternalAppEventResolutionRequestSchema,
} from '../components'

export const integratorsHandler = new Hono()
  .post(
    '/integrators/timeline/2026-09/events',
    sValidator('json', Schema.toStandardSchemaV1(AppEventOccurrenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrators/timeline/2026-09/events/batch',
    sValidator('json', Schema.toStandardSchemaV1(BatchInputAppEventOccurrenceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrators/timeline/2026-09/types/projects',
    sValidator('json', Schema.toStandardSchemaV1(ExternalAppEventResolutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
