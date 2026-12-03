import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      description: 'Get the list of all the categories in TV & iPlayer.',
      operationId: 'Get_Categories_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get categories',
      tags: ['Categories'],
    }),
    validator('query', v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    describeRoute({
      description: 'Get sub-categories',
      operationId: 'Get_Sub-categories_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get sub-categories',
      tags: ['Categories'],
    }),
    validator('param', v.object({ category: v.string() })),
    validator('query', v.object({ lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/episodes',
    describeRoute({
      description: 'Get the list of all the episodes for a given category in TV & iPlayer.',
      operationId: 'Get_Episodes by category_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List all the episodes for a category.',
      tags: ['Episodes'],
    }),
    validator('param', v.object({ category: v.string() })),
    validator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        sort: v.optional(v.picklist(['recent', 'popular'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/highlights',
    describeRoute({
      description: 'Get the editorial highlights of a given category in TV & iPlayer.',
      operationId: 'Get_Highlights by category_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List the highlights for a category.',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', v.object({ category: v.string() })),
    validator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/programmes',
    describeRoute({
      description:
        'Get the list of all the Programmes (TLEOs) for a given category in TV & iPlayer.',
      operationId: 'Get_Programmes by category_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List all the programmes for a category.',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', v.object({ category: v.string() })),
    validator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
