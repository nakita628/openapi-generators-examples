import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add',
    sValidator(
      'json',
      type({
        'values?': type(AttributeValueSchema).array(),
        'timestamp?': NullableTimestampSchema,
        'filters?': AttributeRestSearchFilterSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add/:attributeId',
    sValidator('param', type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/delete/:sightingId',
    sValidator('param', type({ sightingId: SightingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
