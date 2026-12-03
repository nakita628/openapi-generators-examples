import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListSchema, NewListSchema } from '../components'

export const listsHandler = new Hono()
  .get(
    '/lists',
    describeRoute({
      description:
        'retrieves lists with additional metadata like subscriber counts. This may be slow.',
      operationId: 'getLists',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'list of metadata',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({
                    'results?': type(ListSchema).array(),
                    'total?': 'number.integer',
                    'per_page?': 'number.integer',
                    'page?': 'number.integer',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Number of items to return per page'),
            type("'all'").describe('Return all results without pagination'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'query?': 'string',
        'order_by?': "'name' | 'status' | 'created_at' | 'updated_at'",
        'order?': "'ASC' | 'DESC'",
        'minimal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    describeRoute({
      description: 'handles list creation',
      operationId: 'createList',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'updated list object',
          content: { 'application/json': { schema: resolver(type({ 'data?': ListSchema })) } },
        },
      },
    }),
    validator('json', NewListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:list_id',
    describeRoute({
      description:
        'retrieves lists with additional metadata like subscriber counts. This may be slow.',
      operationId: 'getListById',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'list object',
          content: { 'application/json': { schema: resolver(type({ 'data?': ListSchema })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list_id',
    describeRoute({
      description: 'handles list modification',
      operationId: 'updateListById',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'updated list object',
          content: { 'application/json': { schema: resolver(type({ 'data?': ListSchema })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', ListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list_id',
    describeRoute({
      description: 'handles list deletion, either a single one (ID in the URI), or a list.',
      operationId: 'deleteListById',
      tags: ['Lists'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        list_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
