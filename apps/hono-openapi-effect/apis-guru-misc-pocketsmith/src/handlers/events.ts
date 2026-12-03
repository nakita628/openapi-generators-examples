import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EventSchema,
  _400Response,
  _403Response,
  _404Response,
  _409Response,
  _422Response,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/:id',
    describeRoute({
      description: 'Gets a particular event by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get event',
      tags: ['Events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/:id',
    describeRoute({
      description: 'Updates an event by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
        '422': _422Response,
      },
      summary: 'Update event',
      tags: ['Events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
              jsonSchemaExamples: [11.5],
            }),
          ),
          behaviour: Schema.Literals(['one', 'forward', 'all']).annotate({
            description:
              'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
            jsonSchemaExamples: ['all'],
          }),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A note for the event.',
              jsonSchemaExamples: ['Need more beer.'],
            }),
          ),
          repeat_interval: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The repeat interval of the event.',
              jsonSchemaExamples: [1],
            }),
          ),
          repeat_type: Schema.optionalKey(
            Schema.Literals([
              'once',
              'daily',
              'weekly',
              'fortnightly',
              'monthly',
              'yearly',
              'each weekday',
            ]).annotate({
              description: 'The repeat type of the event.',
              jsonSchemaExamples: ['weekly'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:id',
    describeRoute({
      description: 'Deletes an event by its ID.',
      responses: {
        '204': { description: 'Success' },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
      },
      summary: 'Delete event',
      tags: ['Events'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ behaviour: Schema.Literals(['one', 'forward', 'all']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
