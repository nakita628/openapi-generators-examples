import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.partial(v.object({ api_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/stat/',
    describeRoute({
      operationId: 'get_statistics_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ZoneStatsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns overall stagtistics',
      tags: ['info/'],
    }),
    validator(
      'query',
      v.object({
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
    validator('param', v.object({ zone: v.string() })),
    validator(
      'query',
      v.object({
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/tld/',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ZoneInfoSchema)) } },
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
    validator('param', v.object({ zone: v.string() })),
    validator(
      'query',
      v.object({
        page: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
