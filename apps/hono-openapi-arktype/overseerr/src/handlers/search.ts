import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  MovieResultSchema,
  TvResultSchema,
  PersonResultSchema,
  CompanySchema,
  KeywordSchema,
} from '../components'

export const searchHandler = new Hono()
  .get(
    '/search',
    describeRoute({
      summary: 'Search for movies, TV shows, or people',
      description: 'Returns a list of movies, TV shows, or people a JSON object.',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'page?': 'number',
                  'totalPages?': 'number',
                  'totalResults?': 'number',
                  'results?': type(
                    type(type(MovieResultSchema).or(TvResultSchema)).or(PersonResultSchema),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        query: 'string',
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
    '/search/keyword',
    describeRoute({
      summary: 'Search for keywords',
      description: 'Returns a list of TMDB keywords matching the search query',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'page?': 'number',
                  'totalPages?': 'number',
                  'totalResults?': 'number',
                  'results?': type(KeywordSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        query: 'string',
        'page?': type('string').pipe((data, ctx) => {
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
    '/search/company',
    describeRoute({
      summary: 'Search for companies',
      description:
        'Returns a list of TMDB companies matching the search query. (Will not return origin country)',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Results',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'page?': 'number',
                  'totalPages?': 'number',
                  'totalResults?': 'number',
                  'results?': type(CompanySchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        query: 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
