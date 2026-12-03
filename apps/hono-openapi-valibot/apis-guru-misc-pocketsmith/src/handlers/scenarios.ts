import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EventSchema, _403Response, _404Response, _409Response, _422Response } from '../components'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/:id/events',
    describeRoute({
      description: 'Lists events belonging to a scenario by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(EventSchema)) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ start_date: v.string(), end_date: v.string() })),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        amount: v.pipe(
          v.number(),
          v.description(
            'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
          ),
          v.metadata({ examples: [11.5] }),
        ),
        category_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The unique identifier of the category for the event.'),
          v.metadata({ examples: [42] }),
        ),
        date: v.pipe(
          v.string(),
          v.description('The starting date of the event.'),
          v.metadata({ examples: ['2020-10-27'] }),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note for the event.'),
            v.metadata({ examples: ['New beers for sampling over the weekends.'] }),
          ),
        ),
        repeat_interval: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The repeat interval of the event.'),
          v.metadata({ examples: [1] }),
        ),
        repeat_type: v.pipe(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
