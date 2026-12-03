import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../components'

export const aquifersHandler = new Hono()
  .get(
    '/aquifers/',
    describeRoute({
      description: 'return a list of aquifers',
      operationId: 'aquifers_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url',
                  'previous?': 'string.url',
                  results: type(AquiferSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['aquifers'],
    }),
    validator(
      'query',
      type({
        'aquifer_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ordering?': 'string',
        'search?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifers/names/',
    describeRoute({
      description: 'List all aquifers in a simplified format',
      operationId: 'aquifers_names_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AquiferSerializerBasicSchema).array()) },
          },
          description: '',
        },
      },
      tags: ['aquifers'],
    }),
    validator('query', type({ 'search?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifers/:aquifer_id/',
    describeRoute({
      description: 'return details of aquifers',
      operationId: 'aquifers_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AquiferSchema) } },
          description: '',
        },
      },
      tags: ['aquifers'],
    }),
    validator(
      'param',
      type({
        aquifer_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifers/:aquifer_id/files',
    describeRoute({
      description: 'list files found for the aquifer identified in the uri',
      operationId: 'aquifers_files_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
                  'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['aquifers'],
    }),
    validator('param', type({ aquifer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
