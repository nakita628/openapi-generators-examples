import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    page: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
                    totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
                    results: v.array(
                      v.union([MovieResultSchema, TvResultSchema, PersonResultSchema]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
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
                v.partial(
                  v.object({
                    page: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
                    totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
                    results: v.array(KeywordSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['christmas'] })),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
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
                v.partial(
                  v.object({
                    page: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
                    totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
                    results: v.array(CompanySchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['Disney'] })),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
