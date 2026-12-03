import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EventSchema,
  EventIncludeSchema,
  EventListSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      operationId: 'event_list_events_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventListSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Event List',
      tags: ['events'],
    }),
    validator(
      'query',
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Return events marked as deleted?'),
        'before?': type('string').describe(
          'Limit results to those starting before a given datetime.',
        ),
        'after?': type('string').describe(
          'Limit results to those starting before a given datetime.',
        ),
        'require_bills?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Limit results to events with associated bills.'),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventIncludeSchema).array(),
          )
          .describe('Additional includes for the Event response.'),
        'apikey?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:event_id',
    describeRoute({
      description: 'Get details on a single event by ID.',
      operationId: 'event_detail_events__event_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Event Detail',
      tags: ['events'],
    }),
    validator('param', type({ event_id: 'string' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventIncludeSchema).array(),
          )
          .describe('Additional includes for the Event response.'),
        'apikey?': 'string',
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
