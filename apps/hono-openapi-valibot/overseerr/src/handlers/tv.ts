import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        tvId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [76479] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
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
      v.object({
        tvId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [76479] }),
        ),
        seasonId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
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
                v.partial(
                  v.object({
                    page: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
                    totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
                    results: v.array(TvResultSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        tvId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [76479] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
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
                v.partial(
                  v.object({
                    page: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
                    totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
                    results: v.array(TvResultSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        tvId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [76479] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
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
                v.partial(
                  v.object({
                    title: v.pipe(v.string(), v.metadata({ examples: ['The Boys'] })),
                    year: v.pipe(v.number(), v.metadata({ examples: [2019] })),
                    url: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
                    ),
                    criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
                    criticsRating: v.picklist(['Rotten', 'Fresh']),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        tvId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [76479] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
