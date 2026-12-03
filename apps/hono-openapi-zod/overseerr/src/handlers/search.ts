import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  page: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  totalPages: z
                    .number()
                    .meta({ examples: [20] })
                    .exactOptional(),
                  totalResults: z
                    .number()
                    .meta({ examples: [200] })
                    .exactOptional(),
                  results: z
                    .array(z.union([MovieResultSchema, TvResultSchema, PersonResultSchema]))
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        query: z.string().meta({ examples: ['Mulan'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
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
                z.object({
                  page: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  totalPages: z
                    .number()
                    .meta({ examples: [20] })
                    .exactOptional(),
                  totalResults: z
                    .number()
                    .meta({ examples: [200] })
                    .exactOptional(),
                  results: z.array(KeywordSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        query: z.string().meta({ examples: ['christmas'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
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
                z.object({
                  page: z
                    .number()
                    .meta({ examples: [1] })
                    .exactOptional(),
                  totalPages: z
                    .number()
                    .meta({ examples: [20] })
                    .exactOptional(),
                  totalResults: z
                    .number()
                    .meta({ examples: [200] })
                    .exactOptional(),
                  results: z.array(CompanySchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        query: z.string().meta({ examples: ['Disney'] }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
