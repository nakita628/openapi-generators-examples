import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  MetadataSchema,
  VersionsSchema,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const versionsHandler = new Hono()
  .get(
    '/versions',
    describeRoute({
      summary: 'List Content Versions',
      description: 'Get all Content Versions.',
      operationId: 'getContentVersions',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'data?': type(VersionsSchema).array(), 'meta?': MetadataSchema }),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Versions'],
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
    '/versions',
    describeRoute({
      summary: 'Create Multiple Content Versions',
      description: 'Create multiple new Content Versions.',
      operationId: 'createContentVersion',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': VersionsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Versions'],
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', VersionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/versions',
    describeRoute({
      summary: 'Delete Multiple Content Versions',
      description: 'Delete multiple existing Content Versions.',
      operationId: 'deleteContentVersions',
      responses: { '200': { description: 'Successful request' }, '401': UnauthorizedErrorResponse },
      tags: ['Versions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/versions',
    describeRoute({
      summary: 'Update Multiple Content Versions',
      description: 'Update multiple Content Versions at the same time.',
      operationId: 'updateContentVersions',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': type(VersionsSchema).array() })),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
      },
      tags: ['Versions'],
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
    validator('json', type({ 'data?': VersionsSchema, 'keys?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/versions/:id',
    describeRoute({
      summary: 'Retrieve a Content Version',
      description: 'Retrieve a single Content Version by unique identifier.',
      operationId: 'getContentVersion',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': VersionsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Versions'],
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
    '/versions/:id',
    describeRoute({
      summary: 'Delete a Content Version',
      description: 'Delete an existing Content Version.',
      operationId: 'deleteContentVersion',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Versions'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/versions/:id',
    describeRoute({
      summary: 'Update a Content Version',
      description: 'Update an existing Content Version.',
      operationId: 'updateContentVersion',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': VersionsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Versions'],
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
    validator('json', VersionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/versions/:id/save',
    describeRoute({
      summary: 'Save to a Content Version',
      description: 'Save item changes to an existing Content Version.',
      operationId: 'saveContentVersion',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Versions'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/versions/:id/compare',
    describeRoute({
      summary: 'Compare a Content Version',
      description: 'Compare an existing Content Version with the main version of the item.',
      operationId: 'compareContentVersion',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'data?': type({}) })) } },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Versions'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/versions/:id/promote',
    describeRoute({
      summary: 'Promote a Content Version',
      description:
        'Pass the current hash of the main version of the item (obtained from the `compare` endpoint) along with an optional array of field names of which the values are to be promoted (by default, all fields are selected).',
      operationId: 'promoteContentVersion',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Versions'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'mainHash?': type('string').describe(
          'Hash of the main version of the item to be promoted.',
        ),
        'fields?': type('string').describe(
          'Optional array of field names of which the values are to be promoted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
