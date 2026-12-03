import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CalendarSchema } from '../components'

export const calendarsHandler = new Hono()
  .get(
    '/calendars',
    describeRoute({
      description: 'Without params, it returns a list of Calendars the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CalendarSchema).array()) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Calendars',
      tags: ['Calendars'],
    }),
    validator(
      'query',
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'userId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
