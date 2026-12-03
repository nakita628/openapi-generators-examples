import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/stat/',
    describeRoute({
      operationId: 'get_statistics_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ZoneStatsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns overall stagtistics',
      tags: ['info/'],
    }),
    validator(
      'query',
      z.object({
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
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
    validator('param', z.object({ zone: z.string() })),
    validator(
      'query',
      z.object({
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/tld/',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ZoneInfoSchema)) } },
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
    validator('param', z.object({ zone: z.string() })),
    validator(
      'query',
      z.object({
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
