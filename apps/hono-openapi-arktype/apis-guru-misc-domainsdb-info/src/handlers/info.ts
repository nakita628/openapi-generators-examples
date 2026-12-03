import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { APIKeyInfoSchema, ZoneInfoSchema, ZoneStatsSchema } from '../components'

export const infoHandler = new Hono()
  .get(
    '/info/api',
    describeRoute({
      operationId: 'get_api_info_item',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APIKeyInfoSchema) } },
          description: 'Success',
        },
      },
      tags: ['info/'],
    }),
    validator('query', type({ 'api_key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/stat/',
    describeRoute({
      operationId: 'get_statistics_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ZoneStatsSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Returns overall stagtistics',
      tags: ['info/'],
    }),
    validator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/stat/:zone',
    describeRoute({
      operationId: 'get_statistics_item',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ZoneStatsSchema) } },
          description: 'Success',
        },
        '404': { description: 'Zone not found.' },
      },
      summary: 'Returns statistics for specific zone',
      tags: ['info/'],
    }),
    validator('param', type({ zone: 'string' })),
    validator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/tld/',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ZoneInfoSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Returns overall Tld info',
      tags: ['info/'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/tld/:zone',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ZoneInfoSchema) } },
          description: 'Success',
        },
        '404': { description: 'Zone not found.' },
      },
      summary: 'Returns statistics for specific zone',
      tags: ['info/'],
    }),
    validator('param', type({ zone: 'string' })),
    validator(
      'query',
      type({
        'page?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
