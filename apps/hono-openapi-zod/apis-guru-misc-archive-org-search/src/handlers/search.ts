import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/v1/fields',
    describeRoute({
      description: 'Fields that can be requested',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(z.array(FieldSchema)) },
            'application/json': { schema: resolver(z.array(FieldSchema)) },
          },
          description: 'Fields that can be requested',
        },
      },
    }),
    validator('query', z.object({ callback: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/organic',
    describeRoute({
      description: 'Return relevance-based results from search queries\n',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(OrganicResultSchema) },
            'application/json': { schema: resolver(OrganicResultSchema) },
          },
          description: 'Organic Search API. Returns results in descending relevance order',
        },
        default: {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        field: z.string().min(1).max(250).default('identifier').exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(10000),
          )
          .default(1000)
          .exactOptional(),
        total_only: z.stringbool().default(false).exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/scrape',
    describeRoute({
      description: 'Scrape search results from Internet Archive, allowing a scrolling cursor\n',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(ScrapeResultSchema) },
            'application/json': { schema: resolver(ScrapeResultSchema) },
          },
          description: 'Scaping API',
        },
        default: {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        field: z.string().min(1).max(250).default('identifier').exactOptional(),
        sort: z.string().min(5).max(250).exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(10000),
          )
          .default(1000)
          .exactOptional(),
        cursor: z.string().exactOptional(),
        total_only: z.stringbool().default(false).exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
