import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MovieResultSchema, MovieDetailsSchema } from '../components'

export const movieHandler = new Hono()
  .get(
    '/movie/:movieId',
    describeRoute({
      summary: 'Get movie details',
      description: 'Returns full movie details in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'Movie details',
          content: { 'application/json': { schema: resolver(MovieDetailsSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        movieId: type('string').pipe((data, ctx) => {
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
    '/movie/:movieId/recommendations',
    describeRoute({
      summary: 'Get recommended movies',
      description:
        'Returns list of recommended movies based on provided movie ID in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'List of movies',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'page?': 'number',
                  'totalPages?': 'number',
                  'totalResults?': 'number',
                  'results?': type(MovieResultSchema).array(),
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
        movieId: type('string').pipe((data, ctx) => {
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
    '/movie/:movieId/similar',
    describeRoute({
      summary: 'Get similar movies',
      description: 'Returns list of similar movies based on the provided movieId in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'List of movies',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'page?': 'number',
                  'totalPages?': 'number',
                  'totalResults?': 'number',
                  'results?': type(MovieResultSchema).array(),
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
        movieId: type('string').pipe((data, ctx) => {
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
    '/movie/:movieId/ratings',
    describeRoute({
      summary: 'Get movie ratings',
      description: 'Returns ratings based on the provided movieId in a JSON object.',
      tags: ['movies'],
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
                  'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
                  'audienceScore?': 'number',
                  'audienceRating?': "'Spilled' | 'Upright'",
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
        movieId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movie/:movieId/ratingscombined',
    describeRoute({
      summary: 'Get RT and IMDB movie ratings combined',
      description:
        'Returns ratings from RottenTomatoes and IMDB based on the provided movieId in a JSON object.',
      tags: ['movies'],
      responses: {
        '200': {
          description: 'Ratings returned',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'rt?': type({
                    'title?': 'string',
                    'year?': 'number',
                    'url?': 'string',
                    'criticsScore?': 'number',
                    'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
                    'audienceScore?': 'number',
                    'audienceRating?': "'Spilled' | 'Upright'",
                  }),
                  'imdb?': type({
                    'title?': 'string',
                    'url?': 'string',
                    'criticsScore?': 'number',
                  }),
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
        movieId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
