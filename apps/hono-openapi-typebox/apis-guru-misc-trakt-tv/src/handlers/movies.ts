import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const moviesHandler = new Hono()
  .get(
    '/movies/anticipated',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most anticipated movies based on the number of lists a movie appears on.',
      operationId: 'Get the most anticipated movies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      list_count: 5362,
                      movie: {
                        ids: {
                          imdb: 'tt1951266',
                          slug: 'the-hunger-games-mockingjay-part-2-2015',
                          tmdb: 131634,
                          trakt: 89543,
                        },
                        title: 'The Hunger Games: Mockingjay - Part 2',
                        year: 2015,
                      },
                    },
                    {
                      list_count: 4405,
                      movie: {
                        ids: {
                          imdb: 'tt2975590',
                          slug: 'batman-v-superman-dawn-of-justice-2016',
                          tmdb: 209112,
                          trakt: 129583,
                        },
                        title: 'Batman v Superman: Dawn of Justice',
                        year: 2016,
                      },
                    },
                    {
                      list_count: 4185,
                      movie: {
                        ids: {
                          imdb: 'tt2488496',
                          slug: 'star-wars-episode-vii-the-force-awakens-2015',
                          tmdb: 140607,
                          trakt: 94024,
                        },
                        title: 'Star Wars: Episode VII - The Force Awakens',
                        year: 2015,
                      },
                    },
                    {
                      list_count: 2996,
                      movie: {
                        ids: {
                          imdb: 'tt3659388',
                          slug: 'the-martian-2015',
                          tmdb: 286217,
                          trakt: 183371,
                        },
                        title: 'The Martian',
                        year: 2015,
                      },
                    },
                    {
                      list_count: 2902,
                      movie: {
                        ids: {
                          imdb: 'tt1431045',
                          slug: 'deadpool-2016',
                          tmdb: 293660,
                          trakt: 190430,
                        },
                        title: 'Deadpool',
                        year: 2016,
                      },
                    },
                    {
                      list_count: 2675,
                      movie: {
                        ids: {
                          imdb: 'tt3498820',
                          slug: 'captain-america-civil-war-2016',
                          tmdb: 271110,
                          trakt: 169105,
                        },
                        title: 'Captain America: Civil War',
                        year: 2016,
                      },
                    },
                    {
                      list_count: 2629,
                      movie: {
                        ids: {
                          imdb: 'tt3385516',
                          slug: 'x-men-apocalypse-2016',
                          tmdb: 246655,
                          trakt: 149999,
                        },
                        title: 'X-Men: Apocalypse',
                        year: 2016,
                      },
                    },
                    {
                      list_count: 2184,
                      movie: {
                        ids: {
                          imdb: 'tt1386697',
                          slug: 'suicide-squad-2016',
                          tmdb: 297761,
                          trakt: 193079,
                        },
                        title: 'Suicide Squad',
                        year: 2016,
                      },
                    },
                    {
                      list_count: 2127,
                      movie: {
                        ids: {
                          imdb: 'tt2379713',
                          slug: 'spectre-2015',
                          tmdb: 206647,
                          trakt: 128378,
                        },
                        title: 'SPECTRE',
                        year: 2015,
                      },
                    },
                    {
                      list_count: 1951,
                      movie: {
                        ids: {
                          imdb: 'tt0974015',
                          slug: 'justice-league-2017',
                          tmdb: 141052,
                          trakt: 94232,
                        },
                        title: 'Justice League',
                        year: 2017,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get the most anticipated movies',
      tags: ['Movies'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/boxoffice',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns the top 10 grossing movies in the U.S. box office last weekend. Updated every Monday morning.',
      operationId: 'Get the weekend box office',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      movie: {
                        ids: {
                          imdb: 'tt2510894',
                          slug: 'hotel-transylvania-2-2015',
                          tmdb: 159824,
                          trakt: 103449,
                        },
                        title: 'Hotel Transylvania 2',
                        year: 2015,
                      },
                      revenue: 48464322,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt2361509',
                          slug: 'the-intern-2015',
                          tmdb: 257211,
                          trakt: 156997,
                        },
                        title: 'The Intern',
                        year: 2015,
                      },
                      revenue: 17728313,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt4046784',
                          slug: 'maze-runner-the-scorch-trials-2015',
                          tmdb: 294254,
                          trakt: 190987,
                        },
                        title: 'Maze Runner: The Scorch Trials',
                        year: 2015,
                      },
                      revenue: 14271777,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt2719848',
                          slug: 'everest-2015',
                          tmdb: 253412,
                          trakt: 153969,
                        },
                        title: 'Everest',
                        year: 2015,
                      },
                      revenue: 13242895,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt1355683',
                          slug: 'black-mass-2015',
                          tmdb: 261023,
                          trakt: 160067,
                        },
                        title: 'Black Mass',
                        year: 2015,
                      },
                      revenue: 11031215,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt3567288',
                          slug: 'the-visit-2015',
                          tmdb: 298312,
                          trakt: 196859,
                        },
                        title: 'The Visit',
                        year: 2015,
                      },
                      revenue: 6674280,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt3862750',
                          slug: 'the-perfect-guy-2015',
                          tmdb: 304372,
                          trakt: 207114,
                        },
                        title: 'The Perfect Guy',
                        year: 2015,
                      },
                      revenue: 4774505,
                    },
                    {
                      movie: {
                        ids: { imdb: 'tt3832914', slug: 'war-room', tmdb: 323272, trakt: 203901 },
                        title: 'War Room',
                        year: 2015,
                      },
                      revenue: 4242644,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt2403021',
                          slug: 'the-green-inferno-2014',
                          tmdb: 171424,
                          trakt: 109134,
                        },
                        title: 'The Green Inferno',
                        year: 2014,
                      },
                      revenue: 3520626,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt3397884',
                          slug: 'sicario-2015',
                          tmdb: 273481,
                          trakt: 171369,
                        },
                        title: 'Sicario',
                        year: 2015,
                      },
                      revenue: 1717301,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get the weekend box office',
      tags: ['Movies'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/collected/:period',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most collected (unique users) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most Collected movies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      collected_count: 33837,
                      movie: {
                        ids: {
                          imdb: 'tt0848228',
                          slug: 'the-avengers-2012',
                          tmdb: 24428,
                          trakt: 14701,
                        },
                        title: 'The Avengers',
                        year: 2012,
                      },
                      play_count: 102512,
                      watcher_count: 81289,
                    },
                    {
                      collected_count: 32044,
                      movie: {
                        ids: {
                          imdb: 'tt1375666',
                          slug: 'inception-2010',
                          tmdb: 27205,
                          trakt: 16662,
                        },
                        title: 'Inception',
                        year: 2010,
                      },
                      play_count: 88597,
                      watcher_count: 74665,
                    },
                    {
                      collected_count: 31877,
                      movie: {
                        ids: {
                          imdb: 'tt0468569',
                          slug: 'the-dark-knight-2008',
                          tmdb: 155,
                          trakt: 120,
                        },
                        title: 'The Dark Knight',
                        year: 2008,
                      },
                      play_count: 104242,
                      watcher_count: 76254,
                    },
                    {
                      collected_count: 30502,
                      movie: {
                        ids: {
                          imdb: 'tt0903624',
                          slug: 'the-hobbit-an-unexpected-journey-2012',
                          tmdb: 49051,
                          trakt: 34097,
                        },
                        title: 'The Hobbit: An Unexpected Journey',
                        year: 2012,
                      },
                      play_count: 67402,
                      watcher_count: 55355,
                    },
                    {
                      collected_count: 29062,
                      movie: {
                        ids: {
                          imdb: 'tt1345836',
                          slug: 'the-dark-knight-rises-2012',
                          tmdb: 49026,
                          trakt: 34073,
                        },
                        title: 'The Dark Knight Rises',
                        year: 2012,
                      },
                      play_count: 71767,
                      watcher_count: 56916,
                    },
                    {
                      collected_count: 28037,
                      movie: {
                        ids: {
                          imdb: 'tt1392170',
                          slug: 'the-hunger-games-2012',
                          tmdb: 70160,
                          trakt: 51342,
                        },
                        title: 'The Hunger Games',
                        year: 2012,
                      },
                      play_count: 65325,
                      watcher_count: 57603,
                    },
                    {
                      collected_count: 27802,
                      movie: {
                        ids: {
                          imdb: 'tt1300854',
                          slug: 'iron-man-3-2013',
                          tmdb: 68721,
                          trakt: 50134,
                        },
                        title: 'Iron Man 3',
                        year: 2013,
                      },
                      play_count: 63107,
                      watcher_count: 52662,
                    },
                    {
                      collected_count: 27721,
                      movie: {
                        ids: { imdb: 'tt0371746', slug: 'iron-man-2008', tmdb: 1726, trakt: 1157 },
                        title: 'Iron Man',
                        year: 2008,
                      },
                      play_count: 79998,
                      watcher_count: 63920,
                    },
                    {
                      collected_count: 27693,
                      movie: {
                        ids: { imdb: 'tt0499549', slug: 'avatar-2009', tmdb: 19995, trakt: 12269 },
                        title: 'Avatar',
                        year: 2009,
                      },
                      play_count: 78930,
                      watcher_count: 62786,
                    },
                    {
                      collected_count: 27661,
                      movie: {
                        ids: {
                          imdb: 'tt1853728',
                          slug: 'django-unchained-2012',
                          tmdb: 68718,
                          trakt: 50131,
                        },
                        title: 'Django Unchained',
                        year: 2012,
                      },
                      play_count: 60086,
                      watcher_count: 49809,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get the most Collected movies',
      tags: ['Movies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([
            Type.Literal('daily'),
            Type.Literal('weekly'),
            Type.Literal('monthly'),
            Type.Literal('yearly'),
            Type.Literal('all'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/played/:period',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most played (a single user can watch multiple times) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most played movies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      collected_count: 27584,
                      movie: {
                        ids: { imdb: 'tt2294629', slug: 'frozen-2013', tmdb: 109445, trakt: 77349 },
                        title: 'Frozen',
                        year: 2013,
                      },
                      play_count: 109736,
                      watcher_count: 66667,
                    },
                    {
                      collected_count: 31877,
                      movie: {
                        ids: {
                          imdb: 'tt0468569',
                          slug: 'the-dark-knight-2008',
                          tmdb: 155,
                          trakt: 120,
                        },
                        title: 'The Dark Knight',
                        year: 2008,
                      },
                      play_count: 104242,
                      watcher_count: 76254,
                    },
                    {
                      collected_count: 33837,
                      movie: {
                        ids: {
                          imdb: 'tt0848228',
                          slug: 'the-avengers-2012',
                          tmdb: 24428,
                          trakt: 14701,
                        },
                        title: 'The Avengers',
                        year: 2012,
                      },
                      play_count: 102512,
                      watcher_count: 81289,
                    },
                    {
                      collected_count: 26662,
                      movie: {
                        ids: {
                          imdb: 'tt2015381',
                          slug: 'guardians-of-the-galaxy-2014',
                          tmdb: 118340,
                          trakt: 82405,
                        },
                        title: 'Guardians of the Galaxy',
                        year: 2014,
                      },
                      play_count: 97715,
                      watcher_count: 72538,
                    },
                    {
                      collected_count: 6252,
                      movie: {
                        ids: {
                          imdb: 'tt1980929',
                          slug: 'begin-again-2013',
                          tmdb: 198277,
                          trakt: 123759,
                        },
                        title: 'Begin Again',
                        year: 2014,
                      },
                      play_count: 95830,
                      watcher_count: 8487,
                    },
                    {
                      collected_count: 32044,
                      movie: {
                        ids: {
                          imdb: 'tt1375666',
                          slug: 'inception-2010',
                          tmdb: 27205,
                          trakt: 16662,
                        },
                        title: 'Inception',
                        year: 2010,
                      },
                      play_count: 88597,
                      watcher_count: 74665,
                    },
                    {
                      collected_count: 25855,
                      movie: {
                        ids: {
                          imdb: 'tt1323594',
                          slug: 'despicable-me-2010',
                          tmdb: 20352,
                          trakt: 12496,
                        },
                        title: 'Despicable Me',
                        year: 2010,
                      },
                      play_count: 82227,
                      watcher_count: 55443,
                    },
                    {
                      collected_count: 27441,
                      movie: {
                        ids: {
                          imdb: 'tt1228705',
                          slug: 'iron-man-2-2010',
                          tmdb: 10138,
                          trakt: 5355,
                        },
                        title: 'Iron Man 2',
                        year: 2010,
                      },
                      play_count: 81167,
                      watcher_count: 55739,
                    },
                    {
                      collected_count: 16419,
                      movie: {
                        ids: {
                          imdb: 'tt2245084',
                          slug: 'big-hero-6-2014',
                          tmdb: 177572,
                          trakt: 112404,
                        },
                        title: 'Big Hero 6',
                        year: 2014,
                      },
                      play_count: 80008,
                      watcher_count: 45472,
                    },
                    {
                      collected_count: 27721,
                      movie: {
                        ids: { imdb: 'tt0371746', slug: 'iron-man-2008', tmdb: 1726, trakt: 1157 },
                        title: 'Iron Man',
                        year: 2008,
                      },
                      play_count: 79998,
                      watcher_count: 63920,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get the most played movies',
      tags: ['Movies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([
            Type.Literal('daily'),
            Type.Literal('weekly'),
            Type.Literal('monthly'),
            Type.Literal('yearly'),
            Type.Literal('all'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/popular',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most popular movies. Popularity is calculated using the rating percentage and the number of ratings.',
      operationId: 'Get popular movies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ids: {
                        imdb: 'tt0468569',
                        slug: 'the-dark-knight-2008',
                        tmdb: 155,
                        trakt: 16,
                      },
                      title: 'The Dark Knight',
                      year: 2008,
                    },
                    {
                      ids: { imdb: 'tt0137523', slug: 'fight-club-1999', tmdb: 550, trakt: 727 },
                      title: 'Fight Club',
                      year: 1999,
                    },
                    {
                      ids: { imdb: 'tt0107290', slug: 'jurassic-park-1993', tmdb: 329, trakt: 393 },
                      title: 'Jurassic Park',
                      year: 1993,
                    },
                    {
                      ids: {
                        imdb: 'tt0088763',
                        slug: 'back-to-the-future-1985',
                        tmdb: 105,
                        trakt: 308,
                      },
                      title: 'Back to the Future',
                      year: 1985,
                    },
                    {
                      ids: {
                        imdb: 'tt0111161',
                        slug: 'the-shawshank-redemption-1994',
                        tmdb: 278,
                        trakt: 231,
                      },
                      title: 'The Shawshank Redemption',
                      year: 1994,
                    },
                    {
                      ids: {
                        imdb: 'tt1285016',
                        slug: 'the-social-network-2010',
                        tmdb: 37799,
                        trakt: 98,
                      },
                      title: 'The Social Network',
                      year: 2010,
                    },
                    {
                      ids: {
                        imdb: 'tt0076759',
                        slug: 'star-wars-episode-iv-a-new-hope-1977',
                        tmdb: 11,
                        trakt: 738,
                      },
                      title: 'Star Wars: Episode IV - A New Hope',
                      year: 1977,
                    },
                    {
                      ids: {
                        imdb: 'tt0167260',
                        slug: 'the-lord-of-the-rings-the-return-of-the-king-2003',
                        tmdb: 122,
                        trakt: 374,
                      },
                      title: 'The Lord of the Rings: The Return of the King',
                      year: 2003,
                    },
                    {
                      ids: {
                        imdb: 'tt0167261',
                        slug: 'the-lord-of-the-rings-the-two-towers-2002',
                        tmdb: 121,
                        trakt: 373,
                      },
                      title: 'The Lord of the Rings: The Two Towers',
                      year: 2002,
                    },
                    {
                      ids: { imdb: 'tt0133093', slug: 'the-matrix-1999', tmdb: 603, trakt: 269 },
                      title: 'The Matrix',
                      year: 1999,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get popular movies',
      tags: ['Movies'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/recommended/:period',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most recommended movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most recommended movies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      movie: {
                        ids: {
                          imdb: 'tt0468569',
                          slug: 'the-dark-knight-2008',
                          tmdb: 155,
                          trakt: 120,
                        },
                        title: 'The Dark Knight',
                        year: 2008,
                      },
                      user_count: 76254,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt0848228',
                          slug: 'the-avengers-2012',
                          tmdb: 24428,
                          trakt: 14701,
                        },
                        title: 'The Avengers',
                        year: 2012,
                      },
                      user_count: 61289,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt1323594',
                          slug: 'despicable-me-2010',
                          tmdb: 20352,
                          trakt: 12496,
                        },
                        title: 'Despicable Me',
                        year: 2010,
                      },
                      user_count: 55443,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get the most recommended movies',
      tags: ['Movies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([
            Type.Literal('daily'),
            Type.Literal('weekly'),
            Type.Literal('monthly'),
            Type.Literal('yearly'),
            Type.Literal('all'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/trending',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns all movies being watched right now. Movies with the most users are returned first.',
      operationId: 'Get trending movies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      movie: {
                        ids: { imdb: 'tt1104001', slug: 'tron-legacy-2010', tmdb: 20526, trakt: 1 },
                        title: 'TRON: Legacy',
                        year: 2010,
                      },
                      watchers: 21,
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt0468569',
                          slug: 'the-dark-knight-2008',
                          tmdb: 155,
                          trakt: 4,
                        },
                        title: 'The Dark Knight',
                        year: 2008,
                      },
                      watchers: 17,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
            'X-Trending-User-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get trending movies',
      tags: ['Movies'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/updates/id/:start_date',
    describeRoute({
      description:
        '#### &#128196; Pagination\n\nReturns all movie Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated movie Trakt IDs',
      responses: {
        '200': {
          content: { 'application/json': { examples: { response: { value: [1, 20, 34, 50] } } } },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get recently updated movie Trakt IDs',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ start_date: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/updates/:start_date',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all movies updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated movies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      movie: {
                        ids: { imdb: 'tt1104001', slug: 'tron-legacy-2010', tmdb: 20526, trakt: 1 },
                        title: 'TRON: Legacy',
                        year: 2010,
                      },
                      updated_at: '2014-09-22T21:56:03.000Z',
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt0468569',
                          slug: 'the-dark-knight-2008',
                          tmdb: 155,
                          trakt: 4,
                        },
                        title: 'The Dark Knight',
                        year: 2008,
                      },
                      updated_at: '2014-09-23T21:56:03.000Z',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get recently updated movies',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ start_date: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/watched/:period',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most watched (unique users) movies in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most watched movies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      collected_count: 33837,
                      movie: {
                        ids: {
                          imdb: 'tt0848228',
                          slug: 'the-avengers-2012',
                          tmdb: 24428,
                          trakt: 14701,
                        },
                        title: 'The Avengers',
                        year: 2012,
                      },
                      play_count: 102512,
                      watcher_count: 81289,
                    },
                    {
                      collected_count: 31877,
                      movie: {
                        ids: {
                          imdb: 'tt0468569',
                          slug: 'the-dark-knight-2008',
                          tmdb: 155,
                          trakt: 120,
                        },
                        title: 'The Dark Knight',
                        year: 2008,
                      },
                      play_count: 104242,
                      watcher_count: 76254,
                    },
                    {
                      collected_count: 32044,
                      movie: {
                        ids: {
                          imdb: 'tt1375666',
                          slug: 'inception-2010',
                          tmdb: 27205,
                          trakt: 16662,
                        },
                        title: 'Inception',
                        year: 2010,
                      },
                      play_count: 88597,
                      watcher_count: 74665,
                    },
                    {
                      collected_count: 26662,
                      movie: {
                        ids: {
                          imdb: 'tt2015381',
                          slug: 'guardians-of-the-galaxy-2014',
                          tmdb: 118340,
                          trakt: 82405,
                        },
                        title: 'Guardians of the Galaxy',
                        year: 2014,
                      },
                      play_count: 97715,
                      watcher_count: 72538,
                    },
                    {
                      collected_count: 26263,
                      movie: {
                        ids: { imdb: 'tt0133093', slug: 'the-matrix-1999', tmdb: 603, trakt: 481 },
                        title: 'The Matrix',
                        year: 1999,
                      },
                      play_count: 77108,
                      watcher_count: 67228,
                    },
                    {
                      collected_count: 27584,
                      movie: {
                        ids: { imdb: 'tt2294629', slug: 'frozen-2013', tmdb: 109445, trakt: 77349 },
                        title: 'Frozen',
                        year: 2013,
                      },
                      play_count: 109736,
                      watcher_count: 66667,
                    },
                    {
                      collected_count: 27721,
                      movie: {
                        ids: { imdb: 'tt0371746', slug: 'iron-man-2008', tmdb: 1726, trakt: 1157 },
                        title: 'Iron Man',
                        year: 2008,
                      },
                      play_count: 79998,
                      watcher_count: 63920,
                    },
                    {
                      collected_count: 27693,
                      movie: {
                        ids: { imdb: 'tt0499549', slug: 'avatar-2009', tmdb: 19995, trakt: 12269 },
                        title: 'Avatar',
                        year: 2009,
                      },
                      play_count: 78930,
                      watcher_count: 62786,
                    },
                    {
                      collected_count: 27542,
                      movie: {
                        ids: {
                          imdb: 'tt0120737',
                          slug: 'the-lord-of-the-rings-the-fellowship-of-the-ring-2001',
                          tmdb: 120,
                          trakt: 88,
                        },
                        title: 'The Lord of the Rings: The Fellowship of the Ring',
                        year: 2001,
                      },
                      play_count: 69112,
                      watcher_count: 60803,
                    },
                    {
                      collected_count: 25803,
                      movie: {
                        ids: {
                          imdb: 'tt0372784',
                          slug: 'batman-begins-2005',
                          tmdb: 272,
                          trakt: 228,
                        },
                        title: 'Batman Begins',
                        year: 2005,
                      },
                      play_count: 67884,
                      watcher_count: 58057,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get the most watched movies',
      tags: ['Movies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([
            Type.Literal('daily'),
            Type.Literal('weekly'),
            Type.Literal('monthly'),
            Type.Literal('yearly'),
            Type.Literal('all'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id',
    describeRoute({
      description:
        "#### &#10024; Extended Info\n\nReturns a single movie's details.\n\n**Note:** When getting `full` extended info, the `status` field can have a value of `released`, `in production`, `post production`, `planned`, `rumored`, or `canceled`.",
      operationId: 'Get a movie',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    available_translations: ['en'],
                    certification: 'PG-13',
                    comment_count: 92,
                    country: 'us',
                    genres: ['action'],
                    homepage: 'http://disney.go.com/tron/',
                    ids: { imdb: 'tt1104001', slug: 'tron-legacy-2010', tmdb: 20526, trakt: 343 },
                    language: 'en',
                    overview:
                      "Sam Flynn, the tech-savvy and daring son of Kevin Flynn, investigates his father's disappearance and is pulled into The Grid. With the help of  a mysterious program named Quorra, Sam quests to stop evil dictator Clu from crossing into the real world.",
                    rating: 8,
                    released: '2010-12-16',
                    runtime: 125,
                    status: 'released',
                    tagline: 'The Game Has Changed.',
                    title: 'TRON: Legacy',
                    trailer: null,
                    updated_at: '2014-07-23T03:21:46.000Z',
                    votes: 111,
                    year: 2010,
                  },
                },
              },
            },
          },
          description: '```\n/movies/tron-legacy-2010?extended=full\n```',
          headers: {},
        },
      },
      summary: 'Get a movie',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/aliases',
    describeRoute({
      description:
        'Returns all title aliases for a movie.  Includes country where name is different.',
      operationId: 'Get all movie aliases',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { country: 'ca', title: 'Batman 1 - Batman Begins' },
                    { country: 'br', title: 'Batman 5 Begins' },
                    { country: 'ar', title: 'Batman inicia' },
                    { country: 'us', title: 'Batman 5: Batman Begins' },
                    { country: 'tw', title: '蝙蝠俠：開戰時刻' },
                    { country: 'si', title: 'Batman: Na začetku' },
                    { country: 'es', title: 'Batman Begins' },
                    { country: 'de', title: 'Batman Begins' },
                    { country: 'no', title: 'Batman  - Batman Begins' },
                    { country: 'ca', title: 'Batman:Le commencement' },
                    { country: 'us', title: 'Batman Dark Knight 1: Batman Begins' },
                    { country: 'cn', title: '蝙蝠侠：侠影之谜' },
                    { country: 'ru', title: 'Бэтмен: Начало' },
                    { country: 'ua', title: 'Бетмен: Початок' },
                    { country: 'kr', title: '배트맨 비긴즈' },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all movie aliases',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/comments/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a movie. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, and most `plays`.',
      operationId: 'Get all movie comments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: 'Great movie!',
                      created_at: '2011-03-25T22:35:17.000Z',
                      id: 8,
                      likes: 0,
                      parent_id: 0,
                      replies: 1,
                      review: false,
                      spoiler: false,
                      updated_at: '2011-03-25T22:35:17.000Z',
                      user: {
                        ids: { slug: 'sean' },
                        name: 'Sean Rudford',
                        private: false,
                        username: 'sean',
                        vip: true,
                        vip_ep: false,
                      },
                      user_stats: { completed_count: 1, play_count: 1, rating: 8 },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get all movie comments',
      tags: ['Movies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          sort: Type.Union([
            Type.Literal('newest'),
            Type.Literal('oldest'),
            Type.Literal('likes'),
            Type.Literal('replies'),
            Type.Literal('highest'),
            Type.Literal('lowest'),
            Type.Literal('plays'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/lists/:type/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this movie. By default, `personal` lists are returned sorted by the most `popular`.',
      operationId: 'Get lists containing this movie',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      allow_comments: true,
                      comment_count: 10,
                      created_at: '2014-10-11T17:00:54.000Z',
                      description: 'How could my brain conceive them?',
                      display_numbers: true,
                      ids: { slug: 'incredible-thoughts', trakt: 1337 },
                      item_count: 50,
                      likes: 99,
                      name: 'Incredible Thoughts',
                      privacy: 'public',
                      sort_by: 'rank',
                      sort_how: 'asc',
                      type: 'personal',
                      updated_at: '2014-10-11T17:00:54.000Z',
                      user: {
                        ids: { slug: 'justin' },
                        name: 'Justin Nemeth',
                        private: false,
                        username: 'justin',
                        vip: true,
                        vip_ep: false,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get lists containing this movie',
      tags: ['Movies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([
            Type.Literal('all'),
            Type.Literal('personal'),
            Type.Literal('official'),
            Type.Literal('watchlists'),
            Type.Literal('recommendations'),
          ]),
          sort: Type.Union([
            Type.Literal('popular'),
            Type.Literal('likes'),
            Type.Literal('comments'),
            Type.Literal('items'),
            Type.Literal('added'),
            Type.Literal('updated'),
          ]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/people',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a movie. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.',
      operationId: 'Get all people for a movie',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    cast: [
                      {
                        characters: ['Sam Flynn'],
                        person: {
                          ids: { imdb: 'nm1330560', slug: 'garrett-hedlund', tmdb: 9828, trakt: 1 },
                          name: 'Garrett Hedlund',
                        },
                      },
                      {
                        characters: ['Kevin Flynn', 'Clu'],
                        person: {
                          ids: { imdb: 'nm0000313', slug: 'jeff-bridges', tmdb: 1229, trakt: 2 },
                          name: 'Jeff Bridges',
                        },
                      },
                      {
                        characters: ['Quorra'],
                        person: {
                          ids: { imdb: 'nm1312575', slug: 'olivia-wilde', tmdb: 59315, trakt: 3 },
                          name: 'Olivia Wilde',
                        },
                      },
                      {
                        characters: ['Alan Bradley', 'Tron'],
                        person: {
                          ids: {
                            imdb: 'nm0000310',
                            slug: 'bruce-boxleitner',
                            tmdb: 2547,
                            trakt: 4,
                          },
                          name: 'Bruce Boxleitner',
                        },
                      },
                      {
                        characters: ['Siren'],
                        person: {
                          ids: { imdb: '', slug: 'yaya-dacosta', tmdb: 60033, trakt: 5 },
                          name: 'Yaya DaCosta',
                        },
                      },
                      {
                        characters: ['Siren'],
                        person: {
                          ids: { imdb: '', slug: 'serinda-swan', tmdb: 86268, trakt: 6 },
                          name: 'Serinda Swan',
                        },
                      },
                      {
                        characters: ['Siren'],
                        person: {
                          ids: { imdb: 'nm1683768', slug: 'beau-garrett', tmdb: 20403, trakt: 7 },
                          name: 'Beau Garrett',
                        },
                      },
                      {
                        characters: ['Siren'],
                        person: {
                          ids: { imdb: '', slug: 'elizabeth-mathis', tmdb: 130108, trakt: 8 },
                          name: 'Elizabeth Mathis',
                        },
                      },
                      {
                        characters: ['Jarvis'],
                        person: {
                          ids: { imdb: 'nm0289656', slug: 'james-frain', tmdb: 22063, trakt: 9 },
                          name: 'James Frain',
                        },
                      },
                      {
                        characters: ['Young Mrs. Flynn'],
                        person: {
                          ids: { imdb: '', slug: 'amy-esterle', tmdb: 86269, trakt: 10 },
                          name: 'Amy Esterle',
                        },
                      },
                      {
                        characters: ['Sobel'],
                        person: {
                          ids: { imdb: '', slug: 'brandon-jay-mclaren', tmdb: 58371, trakt: 11 },
                          name: 'Brandon Jay McLaren',
                        },
                      },
                      {
                        characters: ['Castor', 'Zuse'],
                        person: {
                          ids: { imdb: 'nm0790688', slug: 'michael-sheen', tmdb: 3968, trakt: 12 },
                          name: 'Michael Sheen',
                        },
                      },
                      {
                        characters: ['Young Sam'],
                        person: {
                          ids: { imdb: '', slug: 'owen-best', tmdb: 109205, trakt: 13 },
                          name: 'Owen Best',
                        },
                      },
                      {
                        characters: ['Green Light Cycle Rider'],
                        person: {
                          ids: {
                            imdb: 'nm1083137',
                            slug: 'michael-teigen',
                            tmdb: 37980,
                            trakt: 14,
                          },
                          name: 'Michael Teigen',
                        },
                      },
                      {
                        characters: ["Masked DJ's"],
                        person: {
                          ids: { imdb: '', slug: 'daft-punk', tmdb: 67931, trakt: 15 },
                          name: 'Daft Punk',
                        },
                      },
                      {
                        characters: ['Chattering Homeless Man'],
                        person: {
                          ids: { imdb: '', slug: 'ron-selmour', tmdb: 10874, trakt: 16 },
                          name: 'Ron Selmour',
                        },
                      },
                      {
                        characters: ['Bartik'],
                        person: {
                          ids: { imdb: '', slug: 'conrad-coates', tmdb: 43263, trakt: 17 },
                          name: 'Conrad Coates',
                        },
                      },
                      {
                        characters: ['Half Faced Man (as Yurij Kis)'],
                        person: {
                          ids: { imdb: '', slug: 'kis-yurij', tmdb: 145110, trakt: 18 },
                          name: 'Kis Yurij',
                        },
                      },
                    ],
                    crew: {
                      art: [
                        {
                          jobs: ['Production Design'],
                          person: {
                            ids: { imdb: '', slug: 'darren-gilford', tmdb: 411385, trakt: 22 },
                            name: 'Darren Gilford',
                          },
                        },
                        {
                          jobs: ['Set Decoration'],
                          person: {
                            ids: {
                              imdb: 'nm0003106',
                              slug: 'lin-macdonald',
                              tmdb: 12384,
                              trakt: 25,
                            },
                            name: 'Lin MacDonald',
                          },
                        },
                      ],
                      camera: [
                        {
                          jobs: ['Director of Photography'],
                          person: {
                            ids: { imdb: '', slug: 'claudio-miranda', tmdb: 51333, trakt: 41 },
                            name: 'Claudio Miranda',
                          },
                        },
                      ],
                      'costume & make-up': [
                        {
                          jobs: ['Costume Design'],
                          person: {
                            ids: {
                              imdb: 'nm0929452',
                              slug: 'michael-wilkinson',
                              tmdb: 5392,
                              trakt: 26,
                            },
                            name: 'Michael Wilkinson',
                          },
                        },
                        {
                          jobs: ['Makeup Department Head'],
                          person: {
                            ids: {
                              imdb: 'nm0196301',
                              slug: 'rosalina-da-silva',
                              tmdb: 75294,
                              trakt: 27,
                            },
                            name: 'Rosalina Da Silva',
                          },
                        },
                        {
                          jobs: ['Costume Supervisor'],
                          person: {
                            ids: { imdb: '', slug: 'tangi-crawford', tmdb: 1323289, trakt: 28 },
                            name: 'Tangi Crawford',
                          },
                        },
                      ],
                      crew: [
                        {
                          jobs: ['Supervising Art Director'],
                          person: {
                            ids: {
                              imdb: 'nm0411131',
                              slug: 'kevin-ishioka',
                              tmdb: 6878,
                              trakt: 23,
                            },
                            name: 'Kevin Ishioka',
                          },
                        },
                        {
                          jobs: ['Supervising Art Director'],
                          person: {
                            ids: {
                              imdb: 'nm0543729',
                              slug: 'mark-w-mansbridge',
                              tmdb: 21070,
                              trakt: 24,
                            },
                            name: 'Mark W. Mansbridge',
                          },
                        },
                      ],
                      directing: [
                        {
                          jobs: ['Director'],
                          person: {
                            ids: {
                              imdb: 'nm2676052',
                              slug: 'joseph-kosinski',
                              tmdb: 86270,
                              trakt: 29,
                            },
                            name: 'Joseph Kosinski',
                          },
                        },
                      ],
                      production: [
                        {
                          jobs: ['Casting'],
                          person: {
                            ids: {
                              imdb: 'nm0104840',
                              slug: 'heike-brandstatter',
                              tmdb: 5362,
                              trakt: 19,
                            },
                            name: 'Heike Brandstatter',
                          },
                        },
                        {
                          jobs: ['Casting'],
                          person: {
                            ids: { imdb: 'nm0278168', slug: 'sarah-finn', tmdb: 7232, trakt: 20 },
                            name: 'Sarah Finn',
                          },
                        },
                        {
                          jobs: ['Casting'],
                          person: {
                            ids: { imdb: 'nm0563042', slug: 'coreen-mayrs', tmdb: 5363, trakt: 21 },
                            name: 'Coreen Mayrs',
                          },
                        },
                        {
                          jobs: ['Producer'],
                          person: {
                            ids: { imdb: '', slug: 'sean-bailey', tmdb: 39387, trakt: 34 },
                            name: 'Sean Bailey',
                          },
                        },
                        {
                          jobs: ['Producer'],
                          person: {
                            ids: { imdb: '', slug: 'steven-lisberger', tmdb: 12859, trakt: 33 },
                            name: 'Steven Lisberger',
                          },
                        },
                        {
                          jobs: ['Producer'],
                          person: {
                            ids: { imdb: '', slug: 'jeffrey-silver', tmdb: 20908, trakt: 35 },
                            name: 'Jeffrey Silver',
                          },
                        },
                        {
                          jobs: ['Producer'],
                          person: {
                            ids: { imdb: '', slug: 'bruce-franklin', tmdb: 113981, trakt: 36 },
                            name: 'Bruce Franklin',
                          },
                        },
                        {
                          jobs: ['Producer'],
                          person: {
                            ids: { imdb: '', slug: 'steve-gaub', tmdb: 63289, trakt: 37 },
                            name: 'Steve Gaub',
                          },
                        },
                        {
                          jobs: ['Producer'],
                          person: {
                            ids: { imdb: '', slug: 'justis-greene', tmdb: 113982, trakt: 38 },
                            name: 'Justis Greene',
                          },
                        },
                        {
                          jobs: ['Producer'],
                          person: {
                            ids: { imdb: '', slug: 'julien-lemaitre', tmdb: 113983, trakt: 39 },
                            name: 'Julien Lemaitre',
                          },
                        },
                        {
                          job: ['Executive Producer'],
                          person: {
                            ids: { imdb: '', slug: 'donald-kushner', tmdb: 6889, trakt: 40 },
                            name: 'Donald Kushner',
                          },
                        },
                      ],
                      sound: [
                        {
                          jobs: ['Music'],
                          person: {
                            ids: { imdb: '', slug: 'daft-punk', tmdb: 67931, trakt: 15 },
                            name: 'Daft Punk',
                          },
                        },
                      ],
                      writing: [
                        {
                          jobs: ['Screenplay'],
                          person: {
                            ids: { imdb: '', slug: 'adam-horowitz', tmdb: 44035, trakt: 30 },
                            name: 'Adam Horowitz',
                          },
                        },
                        {
                          job: ['Screenplay'],
                          person: {
                            ids: { imdb: '', slug: 'richard-jefferies', tmdb: 73570, trakt: 31 },
                            name: 'Richard Jefferies',
                          },
                        },
                        {
                          jobs: ['Screenplay'],
                          person: {
                            ids: { imdb: '', slug: 'edward-kitsis', tmdb: 44034, trakt: 32 },
                            name: 'Edward Kitsis',
                          },
                        },
                        {
                          jobs: ['Screenplay'],
                          person: {
                            ids: { imdb: '', slug: 'steven-lisberger', tmdb: 12859, trakt: 33 },
                            name: 'Steven Lisberger',
                          },
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all people for a movie',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/ratings',
    describeRoute({
      description: 'Returns rating (between 0 and 10) and distribution for a movie.',
      operationId: 'Get movie ratings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    distribution: {
                      '1': 298,
                      '2': 46,
                      '3': 87,
                      '4': 178,
                      '5': 446,
                      '6': 1167,
                      '7': 1855,
                      '8': 1543,
                      '9': 662,
                      '10': 1583,
                    },
                    rating: 7.33778,
                    votes: 7866,
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get movie ratings',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/related',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns related and similar movies.',
      operationId: 'Get related movies',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ids: { imdb: 'tt0107290', slug: 'jurassic-park-1993', tmdb: 329, trakt: 393 },
                      title: 'Jurassic Park',
                      year: 1993,
                    },
                    {
                      ids: {
                        imdb: 'tt0088763',
                        slug: 'back-to-the-future-1985',
                        tmdb: 105,
                        trakt: 308,
                      },
                      title: 'Back to the Future',
                      year: 1985,
                    },
                    {
                      ids: { imdb: 'tt1250777', slug: 'kick-ass-2010', tmdb: 23483, trakt: 171 },
                      title: 'Kick-Ass',
                      year: 2010,
                    },
                    {
                      ids: {
                        imdb: 'tt1119646',
                        slug: 'the-hangover-2009',
                        tmdb: 18785,
                        trakt: 547,
                      },
                      title: 'The Hangover',
                      year: 2009,
                    },
                    {
                      ids: {
                        imdb: 'tt0096874',
                        slug: 'back-to-the-future-part-ii-1989',
                        tmdb: 165,
                        trakt: 384,
                      },
                      title: 'Back to the Future Part II',
                      year: 1989,
                    },
                    {
                      ids: { imdb: 'tt1156398', slug: 'zombieland-2009', tmdb: 19908, trakt: 205 },
                      title: 'Zombieland',
                      year: 2009,
                    },
                    {
                      ids: { imdb: 'tt1375666', slug: 'inception-2010', tmdb: 27205, trakt: 108 },
                      title: 'Inception',
                      year: 2010,
                    },
                    {
                      ids: { imdb: 'tt0172495', slug: 'gladiator-2000', tmdb: 98, trakt: 463 },
                      title: 'Gladiator',
                      year: 2000,
                    },
                    {
                      ids: { imdb: 'tt0208092', slug: 'snatch-2000', tmdb: 107, trakt: 1473 },
                      title: 'Snatch',
                      year: 2000,
                    },
                    {
                      ids: { imdb: 'tt0246578', slug: 'donnie-darko-2001', tmdb: 141, trakt: 114 },
                      title: 'Donnie Darko',
                      year: 2001,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get related movies',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/releases/:country',
    describeRoute({
      description:
        'Returns all releases for a movie including country, certification, release date, release type, and note. The release type can be set to `unknown`, `premiere`, `limited`, `theatrical`, `digital`, `physical`, or `tv`. The `note` might have optional info such as the film festival name for a `premiere` release or Blu-ray specs for a `physical` release. We pull this info from [TMDB](https://developers.themoviedb.org/3/movies/get-movie-release-dates).',
      operationId: 'Get all movie releases',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      certification: 'PG',
                      country: 'us',
                      note: null,
                      release_date: '2010-12-16',
                      release_type: 'theatrical',
                    },
                    {
                      certification: 'PG',
                      country: 'gb',
                      note: null,
                      release_date: '2010-12-17',
                      release_type: 'theatrical',
                    },
                    {
                      certification: '12',
                      country: 'de',
                      note: null,
                      release_date: '2011-01-26',
                      release_type: 'theatrical',
                    },
                    {
                      certification: 'U',
                      country: 'fr',
                      note: null,
                      release_date: '2011-02-09',
                      release_type: 'theatrical',
                    },
                    {
                      certification: '',
                      country: 'it',
                      note: null,
                      release_date: '2010-12-29',
                      release_type: 'theatrical',
                    },
                    {
                      certification: 'PG-13',
                      country: 'tr',
                      note: null,
                      release_date: '2011-01-28',
                      release_type: 'theatrical',
                    },
                    {
                      certification: '',
                      country: 'ca',
                      note: null,
                      release_date: '2010-12-17',
                      release_type: 'theatrical',
                    },
                    {
                      certification: '12',
                      country: 'nl',
                      note: null,
                      release_date: '2011-01-28',
                      release_type: 'theatrical',
                    },
                    {
                      certification: 'Б14',
                      country: 'kz',
                      note: null,
                      release_date: '2010-12-15',
                      release_type: 'theatrical',
                    },
                    {
                      certification: '12',
                      country: 'sk',
                      note: null,
                      release_date: '2011-01-06',
                      release_type: 'theatrical',
                    },
                    {
                      certification: '전체 관람가',
                      country: 'kr',
                      note: null,
                      release_date: '2010-12-29',
                      release_type: 'theatrical',
                    },
                    {
                      certification: 'PG',
                      country: 'au',
                      note: null,
                      release_date: '2010-12-16',
                      release_type: 'theatrical',
                    },
                    {
                      certification: 'PG',
                      country: 'gr',
                      note: null,
                      release_date: '2010-12-16',
                      release_type: 'theatrical',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all movie releases',
      tags: ['Movies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), country: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/stats',
    describeRoute({
      description: 'Returns lots of movie stats.',
      operationId: 'Get movie stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    collectors: 27379,
                    comments: 36,
                    lists: 4561,
                    plays: 51033,
                    recommended: 54321,
                    votes: 7866,
                    watchers: 39204,
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get movie stats',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/studios',
    describeRoute({
      description: 'Returns all studios for a movie.',
      operationId: 'Get movie studios',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      country: 'us',
                      ids: { slug: '20th-century-fox', tmdb: 25, trakt: 20 },
                      name: '20th Century Fox',
                    },
                    {
                      country: 'us',
                      ids: { slug: 'marvel-entertainment', tmdb: 7505, trakt: 19 },
                      name: 'Marvel Entertainment',
                    },
                    {
                      country: 'us',
                      ids: { slug: 'the-donners-company', tmdb: 431, trakt: 25 },
                      name: "The Donners' Company",
                    },
                    {
                      country: 'us',
                      ids: { slug: 'tsg-entertainment', tmdb: 22213, trakt: 22 },
                      name: 'TSG Entertainment',
                    },
                    {
                      country: 'us',
                      ids: { slug: 'genre-films', tmdb: 28788, trakt: 23 },
                      name: 'Genre Films',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get movie studios',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/translations/:language',
    describeRoute({
      description:
        'Returns all translations for a movie, including language and translated values for title, tagline and overview.',
      operationId: 'Get all movie translations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      country: 'us',
                      language: 'en',
                      overview:
                        'Driven by tragedy, billionaire Bruce Wayne dedicates his life to uncovering and defeating the corruption that plagues his home, Gotham City.  Unable to work within the system, he instead creates a new identity, a symbol of fear for the criminal underworld - The Batman.',
                      tagline: 'Evil fears the knight.',
                      title: 'Batman Begins',
                    },
                    {
                      country: 'de',
                      language: 'de',
                      overview: '...',
                      tagline: 'Das Böse fürchtet den Ritter.',
                      title: 'Batman Begins',
                    },
                    {
                      country: 'da',
                      language: 'da',
                      overview: '...',
                      tagline: '',
                      title: 'Batman Begins',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all movie translations',
      tags: ['Movies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), language: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/watching',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all users watching this movie right now.',
      operationId: 'Get users watching right now',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ids: { slug: 'justin' },
                      name: 'Justin Nemeth',
                      private: false,
                      username: 'justin',
                      vip: true,
                      vip_ep: false,
                    },
                    {
                      ids: { slug: 'sean' },
                      name: 'Sean Rudford',
                      private: false,
                      username: 'sean',
                      vip: true,
                      vip_ep: false,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get users watching right now',
      tags: ['Movies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'trakt-api-version': Type.Optional(Type.String()),
          'trakt-api-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
