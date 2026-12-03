import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CalendarSchema } from '../components'

export const calendarsHandler = new Hono()
  .get(
    '/calendars',
    describeRoute({
      description: 'Without params, it returns a list of Calendars the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CalendarSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Calendars',
      tags: ['Calendars'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    (c) => { throw new Error('Not implemented') },
  )
