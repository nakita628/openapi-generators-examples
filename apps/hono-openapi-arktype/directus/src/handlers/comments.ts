import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CommentsSchema,
  MetadataSchema,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const commentsHandler = new Hono()
  .get(
    '/comments',
    describeRoute({
      tags: ['Comments'],
      operationId: 'getComments',
      summary: 'List Comments',
      description: 'List the comments.',
      security: [{ Auth: [] }],
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'data?': type(CommentsSchema).array(), 'meta?': MetadataSchema }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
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
    '/comments',
    describeRoute({
      tags: ['Comments'],
      operationId: 'createComment',
      summary: 'Create a Comment',
      description: 'Create a new comment.',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': CommentsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'json',
      type({
        collection: type('string').describe('Which collection this collection comment is for.'),
        item: 'string',
        comment: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments',
    describeRoute({
      summary: 'Delete Multiple Comments',
      description: 'Delete multiple existing comments.',
      tags: ['Comments'],
      operationId: 'deleteComments',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/comments',
    describeRoute({
      summary: 'Update Multiple Comments',
      description: 'Update multiple comments at the same time.',
      tags: ['Comments'],
      operationId: 'updateComments',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(CommentsSchema).array() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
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
    validator(
      'json',
      type({
        'keys?': 'string[]',
        'data?': type({
          collection: type('string').describe('Which collection this collection comment is for.'),
          'item?': 'string',
          'comment?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id',
    describeRoute({
      tags: ['Comments'],
      operationId: 'getComment',
      summary: 'Retrieve a Comment',
      description: 'Retrieve a single comment by unique identifier.',
      security: [{ Auth: [] }],
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': CommentsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id',
    describeRoute({
      tags: ['Comments'],
      operationId: 'deleteComment',
      summary: 'Delete a Comment',
      description: 'Delete an existing comment.',
      security: [{ Auth: [] }],
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/comments/:id',
    describeRoute({
      tags: ['Comments'],
      operationId: 'updateComment',
      summary: 'Update a Comment',
      description: 'Update an existing comment.',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': CommentsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'json',
      type({
        collection: type('string').describe('Which collection this comment is for.'),
        'item?': 'string',
        'comment?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
