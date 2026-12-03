import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          values: Schema.optionalKey(Schema.Array(AttributeValueSchema)),
          timestamp: Schema.optionalKey(NullableTimestampSchema),
          filters: Schema.optionalKey(AttributeRestSearchFilterSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add/:attributeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/delete/:sightingId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sightingId: SightingIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
