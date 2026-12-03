import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        amount: z
          .number()
          .meta({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          })
          .exactOptional(),
        behaviour: z
          .enum(['one', 'forward', 'all'])
          .meta({
            description:
              'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
            examples: ['all'],
          }),
        note: z
          .string()
          .meta({ description: 'A note for the event.', examples: ['Need more beer.'] })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({ description: 'The repeat interval of the event.', examples: [1] })
          .exactOptional(),
        repeat_type: z
          .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
          .meta({ description: 'The repeat type of the event.', examples: ['weekly'] })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ behaviour: z.enum(['one', 'forward', 'all']) })),
    (c) => { throw new Error('Not implemented') },
  )
