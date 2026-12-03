import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add',
    sValidator(
      'json',
      v.partial(
        v.object({
          values: v.array(AttributeValueSchema),
          timestamp: NullableTimestampSchema,
          filters: AttributeRestSearchFilterSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add/:attributeId',
    sValidator('param', v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/delete/:sightingId',
    sValidator('param', v.object({ sightingId: SightingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
