import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ItemListSchema, ServiceErrorSchema } from '../components'

export const listsHandler = new Hono()
  .get(
    '/lists',
    describeRoute({
      description: 'Returns an array of item lists with their first page of content resolved.',
      operationId: 'getLists',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ItemListSchema)) } },
          description: 'The array of item lists requested.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator(
      'query',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        max_rating: v.optional(v.string()),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        order_by: v.optional(v.picklist(['a-z', 'release-year', 'date-added'])),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
        ),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id',
    describeRoute({
      description: 'Returns a list of items under the specified item list',
      operationId: 'getList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemListSchema) } },
          description: 'The list of items requested.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['content'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        max_rating: v.optional(v.string()),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        order_by: v.optional(v.picklist(['a-z', 'release-year', 'date-added'])),
        param: v.optional(v.string()),
        item_type: v.optional(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
        ),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        ff: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
        lang: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
