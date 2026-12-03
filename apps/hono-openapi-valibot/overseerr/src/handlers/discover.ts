import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MovieResultSchema,
  TvResultSchema,
  PersonResultSchema,
  GenreSchema,
  ProductionCompanySchema,
  NetworkSchema,
  SpokenLanguageSchema,
} from '../components'

export const discoverHandler = new Hono()
  .get(
    '/discover/movies',
    describeRoute({
      summary: 'Discover movies',
      description: 'Returns a list of movies in a JSON object.',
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
        genre: v.optional(v.pipe(v.string(), v.metadata({ examples: [18] }))),
        studio: v.optional(
          v.pipe(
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
        ),
        keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1,2'] }))),
        sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['popularity.desc'] }))),
        primaryReleaseDateGte: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2022-01-01'] })),
        ),
        primaryReleaseDateLte: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2023-01-01'] })),
        ),
        withRuntimeGte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [60] }),
          ),
        ),
        withRuntimeLte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [120] }),
          ),
        ),
        voteAverageGte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [7] }),
          ),
        ),
        voteAverageLte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        voteCountGte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [7] }),
          ),
        ),
        voteCountLte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        watchRegion: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        watchProviders: v.optional(v.pipe(v.string(), v.metadata({ examples: ['8|9'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discover/movies/genre/:genreId',
    describeRoute({
      summary: 'Discover movies by genre',
      description: 'Returns a list of movies based on the provided genre ID in a JSON object.',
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
                    genre: GenreSchema,
                    results: v.array(MovieResultSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ genreId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/discover/movies/language/:language',
    describeRoute({
      summary: 'Discover movies by original language',
      description:
        'Returns a list of movies based on the provided ISO 639-1 language code in a JSON object.',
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
                    language: SpokenLanguageSchema,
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
      v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) }),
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
    '/discover/movies/studio/:studioId',
    describeRoute({
      summary: 'Discover movies by studio',
      description: 'Returns a list of movies based on the provided studio ID in a JSON object.',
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
                    studio: ProductionCompanySchema,
                    results: v.array(MovieResultSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ studioId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/discover/movies/upcoming',
    describeRoute({
      summary: 'Upcoming movies',
      description: 'Returns a list of movies in a JSON object.',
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
    '/discover/tv',
    describeRoute({
      summary: 'Discover TV shows',
      description: 'Returns a list of TV shows in a JSON object.',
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
        genre: v.optional(v.pipe(v.string(), v.metadata({ examples: [18] }))),
        network: v.optional(
          v.pipe(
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
        ),
        keywords: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1,2'] }))),
        sortBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['popularity.desc'] }))),
        firstAirDateGte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2022-01-01'] }))),
        firstAirDateLte: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023-01-01'] }))),
        withRuntimeGte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [60] }),
          ),
        ),
        withRuntimeLte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [120] }),
          ),
        ),
        voteAverageGte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [7] }),
          ),
        ),
        voteAverageLte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        voteCountGte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [7] }),
          ),
        ),
        voteCountLte: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        watchRegion: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        watchProviders: v.optional(v.pipe(v.string(), v.metadata({ examples: ['8|9'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discover/tv/language/:language',
    describeRoute({
      summary: 'Discover TV shows by original language',
      description:
        'Returns a list of TV shows based on the provided ISO 639-1 language code in a JSON object.',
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
                    language: SpokenLanguageSchema,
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
      v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) }),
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
    '/discover/tv/genre/:genreId',
    describeRoute({
      summary: 'Discover TV shows by genre',
      description: 'Returns a list of TV shows based on the provided genre ID in a JSON object.',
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
                    genre: GenreSchema,
                    results: v.array(TvResultSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ genreId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) })),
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
    '/discover/tv/network/:networkId',
    describeRoute({
      summary: 'Discover TV shows by network',
      description: 'Returns a list of TV shows based on the provided network ID in a JSON object.',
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
                    network: NetworkSchema,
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
      v.object({ networkId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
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
    '/discover/tv/upcoming',
    describeRoute({
      summary: 'Discover Upcoming TV shows',
      description: 'Returns a list of upcoming TV shows in a JSON object.',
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
    '/discover/trending',
    describeRoute({
      summary: 'Trending movies and TV',
      description: 'Returns a list of movies and TV shows in a JSON object.',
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
    '/discover/keyword/:keywordId/movies',
    describeRoute({
      summary: 'Get movies from keyword',
      description: 'Returns list of movies based on the provided keyword ID a JSON object.',
      tags: ['search'],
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
        keywordId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [207317] }),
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
    '/discover/genreslider/movie',
    describeRoute({
      summary: 'Get genre slider data for movies',
      description: 'Returns a list of genres with backdrops attached',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Genre slider data returned',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.number(), v.metadata({ examples: [1] })),
                      backdrops: v.array(v.string()),
                      name: v.pipe(v.string(), v.metadata({ examples: ['Genre Name'] })),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discover/genreslider/tv',
    describeRoute({
      summary: 'Get genre slider data for TV series',
      description: 'Returns a list of genres with backdrops attached',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Genre slider data returned',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.number(), v.metadata({ examples: [1] })),
                      backdrops: v.array(v.string()),
                      name: v.pipe(v.string(), v.metadata({ examples: ['Genre Name'] })),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discover/watchlist',
    describeRoute({
      summary: 'Get the Plex watchlist.',
      tags: ['search'],
      responses: {
        '200': {
          description: 'Watchlist data returned',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    page: v.number(),
                    totalPages: v.number(),
                    totalResults: v.number(),
                    results: v.array(
                      v.partial(
                        v.object({
                          tmdbId: v.pipe(v.number(), v.metadata({ examples: [1] })),
                          ratingKey: v.string(),
                          type: v.string(),
                          title: v.string(),
                        }),
                      ),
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
