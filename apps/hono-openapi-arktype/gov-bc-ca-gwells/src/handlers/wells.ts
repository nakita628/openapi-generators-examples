import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

export const wellsHandler = new Hono()
  .get(
    '/wells/',
    describeRoute({
      description: 'returns a list of wells',
      operationId: 'wells_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url',
                  'previous?': 'string.url',
                  results: type(WellListSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'query',
      type({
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
    '/wells/tags/',
    describeRoute({
      description: 'seach for wells by tag or owner',
      operationId: 'wells_tags_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(WellTagSearchSchema).array()) } },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator('query', type({ 'search?': 'string', 'ordering?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/:tag/files',
    describeRoute({
      description: 'list files found for the well identified in the uri',
      operationId: 'wells_files_list',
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
      tags: ['wells'],
    }),
    validator('param', type({ tag: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/:well_tag_number',
    describeRoute({
      description: 'Return well detail.\nThis view is open to all, and has no permissions.',
      operationId: 'wells_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WellDetailSchema) } },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'param',
      type({
        well_tag_number: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
