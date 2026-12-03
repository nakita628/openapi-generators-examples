import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MetadataSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

export const itemsHandler = new Hono()
  .get(
    '/items/:collection',
    describeRoute({
      summary: 'List Items',
      description: 'List the items.',
      tags: ['Items'],
      operationId: 'getItems',
      security: [{ Auth: [] }],
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(type({})).array(), 'meta?': MetadataSchema })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('param', type({ collection: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'groupBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'export?': "'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'",
        'version?': 'string',
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/items/:collection',
    describeRoute({
      summary: 'Create an Item',
      description: 'Create a new item.',
      tags: ['Items'],
      operationId: 'createItem',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('param', type({ collection: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/items/:collection',
    describeRoute({
      summary: 'Delete Multiple Items',
      description: 'Delete multiple existing items.',
      tags: ['Items'],
      operationId: 'deleteItems',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    validator('param', type({ collection: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/items/:collection',
    describeRoute({
      summary: 'Update Multiple Items',
      description: 'Update multiple items at the same time.',
      tags: ['Items'],
      operationId: 'updateItems',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': { schema: resolver(type({ 'data?': type(type({})).array() })) },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('param', type({ collection: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:collection/:id',
    describeRoute({
      summary: 'Retrieve an Item',
      description: 'Retrieve a single item by unique identifier.',
      tags: ['Items'],
      operationId: 'getItem',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': type({}) })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        collection: 'string',
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Incremental index of the item.'),
            type('string').describe('Unique identifier of the item.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'version?': 'string',
        'versionRaw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/items/:collection/:id',
    describeRoute({
      summary: 'Delete an Item',
      description: 'Delete an existing item.',
      tags: ['Items'],
      operationId: 'deleteItem',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        collection: 'string',
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Incremental index of the item.'),
            type('string').describe('Unique identifier of the item.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/items/:collection/:id',
    describeRoute({
      summary: 'Update an Item',
      description: 'Update an existing item.',
      tags: ['Items'],
      operationId: 'updateItem',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': type({}) })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
    }),
    validator(
      'param',
      type({
        collection: 'string',
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Incremental index of the item.'),
            type('string').describe('Unique identifier of the item.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
