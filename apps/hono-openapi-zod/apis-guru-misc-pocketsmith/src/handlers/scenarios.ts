import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EventSchema, _403Response, _404Response, _409Response, _422Response } from '../components'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/:id/events',
    describeRoute({
      description: 'Lists events belonging to a scenario by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EventSchema)) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List events in scenario.',
      tags: ['Events'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ start_date: z.string(), end_date: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scenarios/:id/events',
    describeRoute({
      description: 'Creates an event in a scenario by its ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(EventSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
        '422': _422Response,
      },
      summary: 'Create event in scenario',
      tags: ['Events'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        amount: z
          .number()
          .meta({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          }),
        category_id: z
          .int()
          .meta({
            description: 'The unique identifier of the category for the event.',
            examples: [42],
          }),
        date: z
          .string()
          .meta({ description: 'The starting date of the event.', examples: ['2020-10-27'] }),
        note: z
          .string()
          .meta({
            description: 'A note for the event.',
            examples: ['New beers for sampling over the weekends.'],
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .default(1)
          .meta({ description: 'The repeat interval of the event.', examples: [1] })
          .exactOptional(),
        repeat_type: z
          .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
          .meta({ description: 'The repeat type of the event.', examples: ['weekly'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
