import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get event',
      tags: ['Events'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/:id',
    describeRoute({
      description: 'Updates an event by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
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
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'amount?': type('number').describe(
          'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
        ),
        behaviour: type("'one' | 'forward' | 'all'").describe(
          'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
        ),
        'note?': type('string').describe('A note for the event.'),
        'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
        'repeat_type?': type(
          "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
        ).describe('The repeat type of the event.'),
      }),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ behaviour: "'one' | 'forward' | 'all'" })),
    (c) => { throw new Error('Not implemented') },
  )
