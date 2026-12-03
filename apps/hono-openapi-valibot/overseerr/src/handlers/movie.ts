import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        movieId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [337401] }),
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
                v.partial(
                  v.object({
                    page: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
                    totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
                    results: v.array(MovieResultSchema),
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
        movieId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [337401] }),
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
                v.partial(
                  v.object({
                    page: v.pipe(v.number(), v.metadata({ examples: [1] })),
                    totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
                    totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
                    results: v.array(MovieResultSchema),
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
        movieId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [337401] }),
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
                v.partial(
                  v.object({
                    title: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
                    year: v.pipe(v.number(), v.metadata({ examples: [2020] })),
                    url: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
                    ),
                    criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
                    criticsRating: v.picklist(['Rotten', 'Fresh', 'Certified Fresh']),
                    audienceScore: v.pipe(v.number(), v.metadata({ examples: [65] })),
                    audienceRating: v.picklist(['Spilled', 'Upright']),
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
        movieId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [337401] }),
        ),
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
                v.partial(
                  v.object({
                    rt: v.partial(
                      v.object({
                        title: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
                        year: v.pipe(v.number(), v.metadata({ examples: [2020] })),
                        url: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['http://www.rottentomatoes.com/m/mulan_2020/'] }),
                        ),
                        criticsScore: v.pipe(v.number(), v.metadata({ examples: [85] })),
                        criticsRating: v.picklist(['Rotten', 'Fresh', 'Certified Fresh']),
                        audienceScore: v.pipe(v.number(), v.metadata({ examples: [65] })),
                        audienceRating: v.picklist(['Spilled', 'Upright']),
                      }),
                    ),
                    imdb: v.partial(
                      v.object({
                        title: v.pipe(v.string(), v.metadata({ examples: ['I am Legend'] })),
                        url: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['https://www.imdb.com/title/tt0480249'] }),
                        ),
                        criticsScore: v.pipe(v.number(), v.metadata({ examples: [6.5] })),
                      }),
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
      'param',
      v.object({
        movieId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [337401] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
