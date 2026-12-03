import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DriverSchema } from '../components'

export const driversHandler = new Hono()
  .get(
    '/drivers',
    describeRoute({
      description: 'Without params, it returns a list of Drivers the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DriverSchema).array()) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Drivers',
      tags: ['Drivers'],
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
        'deviceId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'groupId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/drivers',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriverSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a Driver',
      tags: ['Drivers'],
    }),
    validator('json', DriverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/drivers/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriverSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Driver',
      tags: ['Drivers'],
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
    validator('json', DriverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/drivers/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Driver',
      tags: ['Drivers'],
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
