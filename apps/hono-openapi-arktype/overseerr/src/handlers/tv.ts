import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TvResultSchema, SeasonSchema, TvDetailsSchema } from '../components'

export const tvHandler = new Hono()
  .get(
    '/tv/:tvId',
    describeRoute({
      summary: 'Get TV details',
      description: 'Returns full TV details in a JSON object.',
      tags: ['tv'],
      responses: {
        '200': {
          description: 'TV details',
          content: { 'application/json': { schema: resolver(TvDetailsSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tv/:tvId/season/:seasonId',
    describeRoute({
      summary: 'Get season details and episode list',
      description: 'Returns season details with a list of episodes in a JSON object.',
      tags: ['tv'],
      responses: {
        '200': {
          description: 'TV details',
          content: { 'application/json': { schema: resolver(SeasonSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        seasonId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tv/:tvId/recommendations',
    describeRoute({
      summary: 'Get recommended TV series',
      description:
        'Returns list of recommended TV series based on the provided tvId in a JSON object.',
      tags: ['tv'],
      responses: {
        '200': {
          description: 'List of TV series',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'page?': 'number',
                  'totalPages?': 'number',
                  'totalResults?': 'number',
                  'results?': type(TvResultSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tv/:tvId/similar',
    describeRoute({
      summary: 'Get similar TV series',
      description: 'Returns list of similar TV series based on the provided tvId in a JSON object.',
      tags: ['tv'],
      responses: {
        '200': {
          description: 'List of TV series',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'page?': 'number',
                  'totalPages?': 'number',
                  'totalResults?': 'number',
                  'results?': type(TvResultSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'language?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tv/:tvId/ratings',
    describeRoute({
      summary: 'Get TV ratings',
      description: 'Returns ratings based on provided tvId in a JSON object.',
      tags: ['tv'],
      responses: {
        '200': {
          description: 'Ratings returned',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'title?': 'string',
                  'year?': 'number',
                  'url?': 'string',
                  'criticsScore?': 'number',
                  'criticsRating?': "'Rotten' | 'Fresh'",
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        tvId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
