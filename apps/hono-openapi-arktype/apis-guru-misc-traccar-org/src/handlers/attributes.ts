import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AttributeSchema } from '../components'

export const attributesHandler = new Hono()
  .get(
    '/attributes/computed',
    describeRoute({
      description: 'Without params, it returns a list of Attributes the user has access to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AttributeSchema).array()) } },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Attributes',
      tags: ['Attributes'],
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
    '/attributes/computed',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttributeSchema) } },
          description: 'OK',
        },
      },
      summary: 'Create an Attribute',
      tags: ['Attributes'],
    }),
    validator('json', AttributeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/attributes/computed/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AttributeSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update an Attribute',
      tags: ['Attributes'],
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
    validator('json', AttributeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/attributes/computed/:id',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Delete an Attribute',
      tags: ['Attributes'],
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
