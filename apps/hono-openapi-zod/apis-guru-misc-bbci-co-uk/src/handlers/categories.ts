import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) })),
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
    validator('param', z.object({ category: z.string() })),
    validator('query', z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) })),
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
    validator('param', z.object({ category: z.string() })),
    validator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        sort: z.enum(['recent', 'popular']).exactOptional(),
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
    validator('param', z.object({ category: z.string() })),
    validator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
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
    validator('param', z.object({ category: z.string() })),
    validator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
