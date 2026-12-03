import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OverviewEventPagedResultsPublicSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(OverviewEventPagedResultsPublicSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(OverviewEventPagedResultsPublicSchema)),
            },
          },
          description:
            'Returns paged result with found events and continuation token, if database holds more events.',
        },
        '204': { description: 'No event could be found (with passed filter)' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required parameters could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get overview event paged.',
      tags: ['Events'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EventFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/overview',
    describeRoute({
      description: 'Get overview event by id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OverviewEventSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(OverviewEventSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(OverviewEventSchema)) },
          },
          description: 'Returns overview event with specific id.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required parameters could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Event with specified id could not be found.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get overview event',
      tags: ['Events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/parameters',
    describeRoute({
      description: 'Get parameters of an event by id.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventParameterInfoSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventParameterInfoSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventParameterInfoSchema))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required information could not be found in the request/claims.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Required entities could not be found in the database.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal general error occured.',
        },
      },
      summary: 'Get event parameters',
      tags: ['Events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
