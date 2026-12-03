import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MaintenanceSchema } from '../components'

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    describeRoute({
      description: 'Without params, it returns a list of Maintenance the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MaintenanceSchema).array()) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Maintenance',
      tags: ['Maintenance'],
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
    '/maintenance',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MaintenanceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create a Maintenance',
      tags: ['Maintenance'],
    }),
    validator('json', MaintenanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/maintenance/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MaintenanceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Maintenance',
      tags: ['Maintenance'],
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
    validator('json', MaintenanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Maintenance',
      tags: ['Maintenance'],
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
