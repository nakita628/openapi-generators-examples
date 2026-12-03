import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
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
      z.object({
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
        seasonId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] }),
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
                  results: z.array(TvResultSchema).exactOptional(),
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
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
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
                  results: z.array(TvResultSchema).exactOptional(),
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
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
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
                z.object({
                  title: z
                    .string()
                    .meta({ examples: ['The Boys'] })
                    .exactOptional(),
                  year: z
                    .number()
                    .meta({ examples: [2019] })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] })
                    .exactOptional(),
                  criticsScore: z
                    .number()
                    .meta({ examples: [85] })
                    .exactOptional(),
                  criticsRating: z.enum(['Rotten', 'Fresh']).exactOptional(),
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
        tvId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [76479] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
