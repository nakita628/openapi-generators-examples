import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
      }),
    ),
    validator(
      'query',
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    ),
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
                  results: z.array(MovieResultSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
      }),
    ),
    validator(
      'query',
      z.object({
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
                  results: z.array(MovieResultSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
      }),
    ),
    validator(
      'query',
      z.object({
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
                z.object({
                  title: z
                    .string()
                    .meta({ examples: ['Mulan'] })
                    .exactOptional(),
                  year: z
                    .number()
                    .meta({ examples: [2020] })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
                    .exactOptional(),
                  criticsScore: z
                    .number()
                    .meta({ examples: [85] })
                    .exactOptional(),
                  criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
                  audienceScore: z
                    .number()
                    .meta({ examples: [65] })
                    .exactOptional(),
                  audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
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
                z.object({
                  rt: z
                    .object({
                      title: z
                        .string()
                        .meta({ examples: ['Mulan'] })
                        .exactOptional(),
                      year: z
                        .number()
                        .meta({ examples: [2020] })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
                        .exactOptional(),
                      criticsScore: z
                        .number()
                        .meta({ examples: [85] })
                        .exactOptional(),
                      criticsRating: z.enum(['Rotten', 'Fresh', 'Certified Fresh']).exactOptional(),
                      audienceScore: z
                        .number()
                        .meta({ examples: [65] })
                        .exactOptional(),
                      audienceRating: z.enum(['Spilled', 'Upright']).exactOptional(),
                    })
                    .exactOptional(),
                  imdb: z
                    .object({
                      title: z
                        .string()
                        .meta({ examples: ['I am Legend'] })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({ examples: ['https://www.imdb.com/title/tt0480249'] })
                        .exactOptional(),
                      criticsScore: z
                        .number()
                        .meta({ examples: [6.5] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        movieId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [337401] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
