import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AttributeIdSchema,
  AttributeValueSchema,
  AttributeRestSearchFilterSchema,
  EventIdSchema,
  SightingIdSchema,
  UUIDSchema,
  NullableTimestampSchema,
} from '../components'

export const sightingsHandler = new Hono()
  .get(
    '/sightings/index/:eventId',
    tbValidator('param', Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add',
    tbValidator(
      'json',
      Type.Object({
        values: Type.Optional(Type.Array(AttributeValueSchema)),
        timestamp: Type.Optional(NullableTimestampSchema),
        filters: Type.Optional(AttributeRestSearchFilterSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add/:attributeId',
    tbValidator('param', Type.Object({ attributeId: Type.Union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/delete/:sightingId',
    tbValidator('param', Type.Object({ sightingId: SightingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
