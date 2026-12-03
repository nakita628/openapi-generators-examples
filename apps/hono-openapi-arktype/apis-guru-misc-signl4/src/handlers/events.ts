import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorResponseContentSchema,
  EventFilterSchema,
  EventParameterInfoSchema,
  OverviewEventSchema,
  OverviewEventPagedResultsPublicSchema,
} from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/paged',
    describeRoute({
      description:
        'Get overview event paged. If there are more results, you also get a continuation token which you can add to the event filter.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OverviewEventPagedResultsPublicSchema) },
            'text/json': { schema: resolver(OverviewEventPagedResultsPublicSchema) },
            'text/plain': { schema: resolver(OverviewEventPagedResultsPublicSchema) },
          },
          description:
            'Returns paged result with found events and continuation token, if database holds more events.',
        },
        '204': { description: 'No event could be found (with passed filter)' },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required parameters could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get overview event paged.',
      tags: ['Events'],
    }),
    validator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', EventFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/overview',
    describeRoute({
      description: 'Get overview event by id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OverviewEventSchema) },
            'text/json': { schema: resolver(OverviewEventSchema) },
            'text/plain': { schema: resolver(OverviewEventSchema) },
          },
          description: 'Returns overview event with specific id.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required parameters could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Event with specified id could not be found.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get overview event',
      tags: ['Events'],
    }),
    validator('param', type({ eventId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/parameters',
    describeRoute({
      description: 'Get parameters of an event by id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(EventParameterInfoSchema).array()) },
            'text/json': { schema: resolver(type(EventParameterInfoSchema).array()) },
            'text/plain': { schema: resolver(type(EventParameterInfoSchema).array()) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/json': { schema: resolver(ErrorResponseContentSchema) },
            'text/plain': { schema: resolver(ErrorResponseContentSchema) },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get event parameters',
      tags: ['Events'],
    }),
    validator('param', type({ eventId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
