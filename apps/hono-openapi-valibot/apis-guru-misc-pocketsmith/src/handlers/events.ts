import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.object({
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            ),
            v.metadata({ examples: [11.5] }),
          ),
        ),
        behaviour: v.pipe(
          v.picklist(['one', 'forward', 'all']),
          v.description(
            'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
          ),
          v.metadata({ examples: ['all'] }),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note for the event.'),
            v.metadata({ examples: ['Need more beer.'] }),
          ),
        ),
        repeat_interval: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The repeat interval of the event.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        repeat_type: v.optional(
          v.pipe(
            v.picklist([
              'once',
              'daily',
              'weekly',
              'fortnightly',
              'monthly',
              'yearly',
              'each weekday',
            ]),
            v.description('The repeat type of the event.'),
            v.metadata({ examples: ['weekly'] }),
          ),
        ),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ behaviour: v.picklist(['one', 'forward', 'all']) })),
    (c) => { throw new Error('Not implemented') },
  )
