import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AttributeIdSchema,
  AttributeValueSchema,
  AttributeRestSearchFilterSchema,
  EventIdSchema,
  SightingIdSchema,
  UUIDSchema,
  NullableTimestampSchema,
  SightingListResponseResponse,
  SightingResponseResponse,
  DeleteSightingResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const sightingsHandler = new Hono()
  .get(
    '/sightings/index/:eventId',
    describeRoute({
      summary: 'Get sightings by event ID',
      operationId: 'getSightingsByEventId',
      tags: ['Sightings'],
      responses: {
        '200': SightingListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/add',
    describeRoute({
      summary: 'Add sightings of a list of values',
      operationId: 'addSightingByValue',
      tags: ['Sightings'],
      responses: {
        '200': SightingResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Add sighting of an attribute',
      operationId: 'addSighting',
      tags: ['Sightings'],
      responses: {
        '200': SightingResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sightings/delete/:sightingId',
    describeRoute({
      summary: 'Delete sighting',
      operationId: 'deleteSighting',
      tags: ['Sightings'],
      responses: {
        '200': DeleteSightingResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ sightingId: SightingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
