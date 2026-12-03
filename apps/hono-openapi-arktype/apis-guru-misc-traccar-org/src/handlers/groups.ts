import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GroupSchema } from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      description: 'Without any params, returns a list of the Groups the user belongs to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(GroupSchema).array()) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Groups',
      tags: ['Groups'],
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
    '/groups',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'OK',
        },
        '400': { content: {}, description: 'No permission' },
      },
      summary: 'Create a Group',
      tags: ['Groups'],
    }),
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update a Group',
      tags: ['Groups'],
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
    validator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete a Group',
      tags: ['Groups'],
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
