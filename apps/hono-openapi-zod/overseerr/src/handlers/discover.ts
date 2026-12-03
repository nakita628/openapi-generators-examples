import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        genre: z
          .string()
          .meta({ examples: [18] })
          .exactOptional(),
        studio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        keywords: z
          .string()
          .meta({ examples: ['1,2'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['popularity.desc'] })
          .exactOptional(),
        primaryReleaseDateGte: z
          .string()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        primaryReleaseDateLte: z
          .string()
          .meta({ examples: ['2023-01-01'] })
          .exactOptional(),
        withRuntimeGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [60] })
          .exactOptional(),
        withRuntimeLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [120] })
          .exactOptional(),
        voteAverageGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7] })
          .exactOptional(),
        voteAverageLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        voteCountGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7] })
          .exactOptional(),
        voteCountLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        watchRegion: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        watchProviders: z
          .string()
          .meta({ examples: ['8|9'] })
          .exactOptional(),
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
                  genre: GenreSchema.exactOptional(),
                  results: z.array(MovieResultSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ genreId: z.string().meta({ examples: ['1'] }) })),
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
                  language: SpokenLanguageSchema.exactOptional(),
                  results: z.array(MovieResultSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ language: z.string().meta({ examples: ['en'] }) })),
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
                  studio: ProductionCompanySchema.exactOptional(),
                  results: z.array(MovieResultSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ studioId: z.string().meta({ examples: ['1'] }) })),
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
        genre: z
          .string()
          .meta({ examples: [18] })
          .exactOptional(),
        network: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        keywords: z
          .string()
          .meta({ examples: ['1,2'] })
          .exactOptional(),
        sortBy: z
          .string()
          .meta({ examples: ['popularity.desc'] })
          .exactOptional(),
        firstAirDateGte: z
          .string()
          .meta({ examples: ['2022-01-01'] })
          .exactOptional(),
        firstAirDateLte: z
          .string()
          .meta({ examples: ['2023-01-01'] })
          .exactOptional(),
        withRuntimeGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [60] })
          .exactOptional(),
        withRuntimeLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [120] })
          .exactOptional(),
        voteAverageGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7] })
          .exactOptional(),
        voteAverageLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        voteCountGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7] })
          .exactOptional(),
        voteCountLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        watchRegion: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        watchProviders: z
          .string()
          .meta({ examples: ['8|9'] })
          .exactOptional(),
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
                  language: SpokenLanguageSchema.exactOptional(),
                  results: z.array(TvResultSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ language: z.string().meta({ examples: ['en'] }) })),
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
                  genre: GenreSchema.exactOptional(),
                  results: z.array(TvResultSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ genreId: z.string().meta({ examples: ['1'] }) })),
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
                  network: NetworkSchema.exactOptional(),
                  results: z.array(TvResultSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ networkId: z.string().meta({ examples: ['1'] }) })),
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
        keywordId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [207317] }),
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
                z.array(
                  z.object({
                    id: z
                      .number()
                      .meta({ examples: [1] })
                      .exactOptional(),
                    backdrops: z.array(z.string()).exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Genre Name'] })
                      .exactOptional(),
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
                z.array(
                  z.object({
                    id: z
                      .number()
                      .meta({ examples: [1] })
                      .exactOptional(),
                    backdrops: z.array(z.string()).exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Genre Name'] })
                      .exactOptional(),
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
                z.object({
                  page: z.number().exactOptional(),
                  totalPages: z.number().exactOptional(),
                  totalResults: z.number().exactOptional(),
                  results: z
                    .array(
                      z.object({
                        tmdbId: z
                          .number()
                          .meta({ examples: [1] })
                          .exactOptional(),
                        ratingKey: z.string().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      }),
                    )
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
