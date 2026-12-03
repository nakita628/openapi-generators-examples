import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CollectionResponseExternalUnifiedEventSchema,
  VisibleExternalEventTypeNamesSchema,
  ErrorResponse,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/event-occurrences/2026-09',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve events',
      description:
        'Retrieve event occurrences for a specified date in September 2026. This endpoint allows you to filter and sort events based on various criteria, such as event type, object type, and occurrence dates. It supports pagination and can return specific properties of events if requested.',
      operationId: 'get-/events/event-occurrences/2026-09_/events/event-occurrences/2026-03',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(CollectionResponseExternalUnifiedEventSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['oauth'] }],
    }),
    validator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'eventType?': 'string',
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'objectId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'objectProperty.{propname}?': type({}),
        'objectType?': 'string',
        'occurredAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'occurredBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'properties?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'property.{propname}?': type({}),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/event-occurrences/2026-09/event-types',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve event types',
      description:
        'Retrieve a list of event type names. You may use these event types to query the API for event occurrences of a desired type.\n\nNote: the `get_types` method is only supported in the Python SDK version `12.0.0-beta.1` or later. ',
      operationId:
        'get-/events/event-occurrences/2026-09/event-types_/events/event-occurrences/2026-03/event-types',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(VisibleExternalEventTypeNamesSchema),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['oauth'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
