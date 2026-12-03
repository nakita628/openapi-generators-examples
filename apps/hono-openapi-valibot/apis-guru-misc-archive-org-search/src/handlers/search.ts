import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/v1/fields',
    describeRoute({
      description: 'Fields that can be requested',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(v.array(FieldSchema)) },
            'application/json': { schema: resolver(v.array(FieldSchema)) },
          },
          description: 'Fields that can be requested',
        },
      },
    }),
    validator('query', v.partial(v.object({ callback: v.string() }))),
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
      v.object({
        q: v.optional(v.string()),
        field: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          'identifier',
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        total_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        callback: v.optional(v.string()),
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
      v.object({
        q: v.optional(v.string()),
        field: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          'identifier',
        ),
        sort: v.optional(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(250))),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        cursor: v.optional(v.string()),
        total_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        callback: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
