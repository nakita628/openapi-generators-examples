import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add',
    sValidator(
      'json',
      z.object({
        values: z.array(AttributeValueSchema).exactOptional(),
        timestamp: NullableTimestampSchema.exactOptional(),
        filters: AttributeRestSearchFilterSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add/:attributeId',
    sValidator('param', z.object({ attributeId: z.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/delete/:sightingId',
    sValidator('param', z.object({ sightingId: SightingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
