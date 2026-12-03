import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CalendarSchema } from '../components'

export const calendarsHandler = new Hono()
  .get(
    '/calendars',
    describeRoute({
      description: 'Without params, it returns a list of Calendars the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CalendarSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Calendars',
      tags: ['Calendars'],
    }),
    validator(
      'query',
      z.object({
        all: z.stringbool().exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calendars',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a Calendar',
      tags: ['Calendars'],
    }),
    validator('json', CalendarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/calendars/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CalendarSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Calendar',
      tags: ['Calendars'],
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
    validator('json', CalendarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/calendars/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Calendar',
      tags: ['Calendars'],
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
    (c) => { throw new Error('Not implemented') },
  )
