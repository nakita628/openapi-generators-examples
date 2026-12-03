import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })),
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
    validator('param', type({ category: 'string' })),
    validator('query', type({ lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'" })),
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
    validator('param', type({ category: 'string' })),
    validator(
      'query',
      type({
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'recent' | 'popular'",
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
    validator('param', type({ category: 'string' })),
    validator(
      'query',
      type({
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        'mixin?': "'live' | 'promotions'",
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
    validator('param', type({ category: 'string' })),
    validator(
      'query',
      type({
        lang: "'en' | 'cy' | 'ga' | 'gd' | 'pi'",
        rights: "'mobile' | 'tv' | 'web'",
        availability: "'all' | 'available'",
        page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        per_page: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
