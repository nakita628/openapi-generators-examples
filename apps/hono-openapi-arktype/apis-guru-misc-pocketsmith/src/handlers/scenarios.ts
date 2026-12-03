import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { EventSchema, _403Response, _404Response, _409Response, _422Response } from '../components'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/:id/events',
    describeRoute({
      description: 'Lists events belonging to a scenario by their ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(EventSchema).array()) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ start_date: 'string', end_date: 'string' })),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        amount: type('number').describe(
          'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
        ),
        category_id: type('number.integer').describe(
          'The unique identifier of the category for the event.',
        ),
        date: type('string').describe('The starting date of the event.'),
        'note?': type('string').describe('A note for the event.'),
        'repeat_interval?': type('number.integer').describe('The repeat interval of the event.'),
        repeat_type: type(
          "'once' | 'daily' | 'weekly' | 'fortnightly' | 'monthly' | 'yearly' | 'each weekday'",
        ).describe('The repeat type of the event.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
