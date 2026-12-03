import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const showsHandler = new Hono()
  .get(
    '/shows/anticipated',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most anticipated shows based on the number of lists a show appears on.',
      operationId: 'Get the most anticipated shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      list_count: 5383,
                      show: {
                        ids: {
                          imdb: 'tt4016454',
                          slug: 'supergirl',
                          tmdb: 62688,
                          trakt: 99046,
                          tvdb: 295759,
                        },
                        title: 'Supergirl',
                        year: 2015,
                      },
                    },
                    {
                      list_count: 3132,
                      show: {
                        ids: {
                          imdb: 'tt2357547',
                          slug: 'marvel-s-jessica-jones',
                          tmdb: 38472,
                          trakt: 79385,
                          tvdb: 284190,
                        },
                        title: "Marvel's Jessica Jones",
                        year: 2015,
                      },
                    },
                    {
                      list_count: 3095,
                      show: {
                        ids: {
                          imdb: 'tt4052886',
                          slug: 'lucifer',
                          tmdb: 63174,
                          trakt: 98990,
                          tvdb: 295685,
                        },
                        title: 'Lucifer',
                        year: 2016,
                      },
                    },
                    {
                      list_count: 1704,
                      show: {
                        ids: {
                          imdb: 'tt4189022',
                          slug: 'ash-vs-evil-dead',
                          tmdb: 62264,
                          trakt: 99460,
                          tvdb: 296295,
                        },
                        title: 'Ash vs Evil Dead',
                        year: 2015,
                      },
                    },
                    {
                      list_count: 1655,
                      show: {
                        ids: {
                          imdb: 'tt3230854',
                          slug: 'the-expanse',
                          tmdb: null,
                          trakt: 77199,
                          tvdb: 280619,
                        },
                        title: 'The Expanse',
                        year: 2015,
                      },
                    },
                    {
                      list_count: 1481,
                      show: {
                        ids: {
                          imdb: 'tt3865236',
                          slug: 'into-the-badlands',
                          tmdb: 47450,
                          trakt: 82217,
                          tvdb: 289079,
                        },
                        title: 'Into the Badlands',
                        year: 2015,
                      },
                    },
                    {
                      list_count: 1332,
                      show: {
                        ids: {
                          imdb: 'tt4209256',
                          slug: 'colony',
                          tmdb: 62858,
                          trakt: 95966,
                          tvdb: 284210,
                        },
                        title: 'Colony',
                        year: 2016,
                      },
                    },
                    {
                      list_count: 1060,
                      show: {
                        ids: {
                          imdb: 'tt4428124',
                          slug: 'wicked-city',
                          tmdb: 62927,
                          trakt: 98888,
                          tvdb: 295518,
                        },
                        title: 'Wicked City',
                        year: 2015,
                      },
                    },
                    {
                      list_count: 982,
                      show: {
                        ids: {
                          imdb: 'tt3322314',
                          slug: 'marvel-s-luke-cage',
                          tmdb: 62126,
                          trakt: 79382,
                          tvdb: 284192,
                        },
                        title: "Marvel's Luke Cage",
                        year: 2016,
                      },
                    },
                    {
                      list_count: 838,
                      show: {
                        ids: {
                          imdb: 'tt3216608',
                          slug: 'dr-ken-1969',
                          tmdb: 62776,
                          trakt: 98913,
                          tvdb: 295557,
                        },
                        title: 'Dr. Ken',
                        year: 2015,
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
      summary: 'Get the most anticipated shows',
      tags: ['Shows'],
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
    '/shows/collected/:period',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most collected (unique users) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most collected shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      collected_count: 7427018,
                      collector_count: 23876,
                      play_count: 19286818,
                      show: {
                        ids: {
                          imdb: 'tt0096697',
                          slug: 'the-simpsons',
                          tmdb: 456,
                          trakt: 455,
                          tvdb: 71663,
                        },
                        title: 'The Simpsons',
                        year: 1989,
                      },
                      watcher_count: 56216,
                    },
                    {
                      collected_count: 6635583,
                      collector_count: 54953,
                      play_count: 23542030,
                      show: {
                        ids: {
                          imdb: 'tt0898266',
                          slug: 'the-big-bang-theory',
                          tmdb: 1418,
                          trakt: 1409,
                          tvdb: 80379,
                        },
                        title: 'The Big Bang Theory',
                        year: 2007,
                      },
                      watcher_count: 155291,
                    },
                    {
                      collected_count: 4529880,
                      collector_count: 32335,
                      play_count: 19787304,
                      show: {
                        ids: {
                          imdb: 'tt0460649',
                          slug: 'how-i-met-your-mother',
                          tmdb: 1100,
                          trakt: 1095,
                          tvdb: 75760,
                        },
                        title: 'How I Met Your Mother',
                        year: 2005,
                      },
                      watcher_count: 100242,
                    },
                    {
                      collected_count: 3550246,
                      collector_count: 4511,
                      play_count: 17845449,
                      show: {
                        ids: {
                          imdb: 'tt0115147',
                          slug: 'the-daily-show-with-jon-stewart',
                          tmdb: 2224,
                          trakt: 2211,
                          tvdb: 71256,
                        },
                        title: 'The Daily Show with Jon Stewart',
                        year: 1996,
                      },
                      watcher_count: 8050,
                    },
                    {
                      collected_count: 3347336,
                      collector_count: 16230,
                      play_count: 12379465,
                      show: {
                        ids: {
                          imdb: 'tt0108778',
                          slug: 'friends',
                          tmdb: 1668,
                          trakt: 1657,
                          tvdb: 79168,
                        },
                        title: 'Friends',
                        year: 1994,
                      },
                      watcher_count: 53775,
                    },
                    {
                      collected_count: 3273255,
                      collector_count: 23114,
                      play_count: 7879681,
                      show: {
                        ids: {
                          imdb: 'tt0182576',
                          slug: 'family-guy',
                          tmdb: 1434,
                          trakt: 1425,
                          tvdb: 75978,
                        },
                        title: 'Family Guy',
                        year: 1999,
                      },
                      watcher_count: 48984,
                    },
                    {
                      collected_count: 3119930,
                      collector_count: 24399,
                      play_count: 11294835,
                      show: {
                        ids: {
                          imdb: 'tt0460681',
                          slug: 'supernatural',
                          tmdb: 1622,
                          trakt: 1611,
                          tvdb: 78901,
                        },
                        title: 'Supernatural',
                        year: 2005,
                      },
                      watcher_count: 68267,
                    },
                    {
                      collected_count: 2965842,
                      collector_count: 19450,
                      play_count: 7267474,
                      show: {
                        ids: {
                          imdb: 'tt0121955',
                          slug: 'south-park',
                          tmdb: 2190,
                          trakt: 2177,
                          tvdb: 75897,
                        },
                        title: 'South Park',
                        year: 1997,
                      },
                      watcher_count: 41844,
                    },
                    {
                      collected_count: 2570535,
                      collector_count: 28446,
                      play_count: 7997522,
                      show: {
                        ids: {
                          imdb: 'tt1442437',
                          slug: 'modern-family',
                          tmdb: 1421,
                          trakt: 1412,
                          tvdb: 95011,
                        },
                        title: 'Modern Family',
                        year: 2009,
                      },
                      watcher_count: 72285,
                    },
                    {
                      collected_count: 2546116,
                      collector_count: 20113,
                      play_count: 8986802,
                      show: {
                        ids: {
                          imdb: 'tt0412142',
                          slug: 'house',
                          tmdb: 1408,
                          trakt: 1399,
                          tvdb: 73255,
                        },
                        title: 'House',
                        year: 2004,
                      },
                      watcher_count: 54604,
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
      summary: 'Get the most collected shows',
      tags: ['Shows'],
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
    '/shows/played/:period',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most played (a single user can watch multiple episodes multiple times) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most played shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      collected_count: 6635583,
                      collector_count: 54953,
                      play_count: 23542030,
                      show: {
                        ids: {
                          imdb: 'tt0898266',
                          slug: 'the-big-bang-theory',
                          tmdb: 1418,
                          trakt: 1409,
                          tvdb: 80379,
                        },
                        title: 'The Big Bang Theory',
                        year: 2007,
                      },
                      watcher_count: 155291,
                    },
                    {
                      collected_count: 4529880,
                      collector_count: 32335,
                      play_count: 19787304,
                      show: {
                        ids: {
                          imdb: 'tt0460649',
                          slug: 'how-i-met-your-mother',
                          tmdb: 1100,
                          trakt: 1095,
                          tvdb: 75760,
                        },
                        title: 'How I Met Your Mother',
                        year: 2005,
                      },
                      watcher_count: 100242,
                    },
                    {
                      collected_count: 7427018,
                      collector_count: 23876,
                      play_count: 19286818,
                      show: {
                        ids: {
                          imdb: 'tt0096697',
                          slug: 'the-simpsons',
                          tmdb: 456,
                          trakt: 455,
                          tvdb: 71663,
                        },
                        title: 'The Simpsons',
                        year: 1989,
                      },
                      watcher_count: 56216,
                    },
                    {
                      collected_count: 3550246,
                      collector_count: 4511,
                      play_count: 17845449,
                      show: {
                        ids: {
                          imdb: 'tt0115147',
                          slug: 'the-daily-show-with-jon-stewart',
                          tmdb: 2224,
                          trakt: 2211,
                          tvdb: 71256,
                        },
                        title: 'The Daily Show with Jon Stewart',
                        year: 1996,
                      },
                      watcher_count: 8050,
                    },
                    {
                      collected_count: 3347336,
                      collector_count: 16230,
                      play_count: 12379465,
                      show: {
                        ids: {
                          imdb: 'tt0108778',
                          slug: 'friends',
                          tmdb: 1668,
                          trakt: 1657,
                          tvdb: 79168,
                        },
                        title: 'Friends',
                        year: 1994,
                      },
                      watcher_count: 53775,
                    },
                    {
                      collected_count: 3119930,
                      collector_count: 24399,
                      play_count: 11294835,
                      show: {
                        ids: {
                          imdb: 'tt0460681',
                          slug: 'supernatural',
                          tmdb: 1622,
                          trakt: 1611,
                          tvdb: 78901,
                        },
                        title: 'Supernatural',
                        year: 2005,
                      },
                      watcher_count: 68267,
                    },
                    {
                      collected_count: 2423833,
                      collector_count: 57617,
                      play_count: 9945882,
                      show: {
                        ids: {
                          imdb: 'tt1520211',
                          slug: 'the-walking-dead',
                          tmdb: 1402,
                          trakt: 1393,
                          tvdb: 153021,
                        },
                        title: 'The Walking Dead',
                        year: 2010,
                      },
                      watcher_count: 163097,
                    },
                    {
                      collected_count: 2251539,
                      collector_count: 17682,
                      play_count: 9766448,
                      show: {
                        ids: {
                          imdb: 'tt0413573',
                          slug: 'grey-s-anatomy',
                          tmdb: 1416,
                          trakt: 1407,
                          tvdb: 73762,
                        },
                        title: "Grey's Anatomy",
                        year: 2005,
                      },
                      watcher_count: 46170,
                    },
                    {
                      collected_count: 2546116,
                      collector_count: 20113,
                      play_count: 8986802,
                      show: {
                        ids: {
                          imdb: 'tt0412142',
                          slug: 'house',
                          tmdb: 1408,
                          trakt: 1399,
                          tvdb: 73255,
                        },
                        title: 'House',
                        year: 2004,
                      },
                      watcher_count: 54604,
                    },
                    {
                      collected_count: 2436824,
                      collector_count: 73224,
                      play_count: 8784154,
                      show: {
                        ids: {
                          imdb: 'tt0944947',
                          slug: 'game-of-thrones',
                          tmdb: 1399,
                          trakt: 1390,
                          tvdb: 121361,
                        },
                        title: 'Game of Thrones',
                        year: 2011,
                      },
                      watcher_count: 203742,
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
      summary: 'Get the most played shows',
      tags: ['Shows'],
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
    '/shows/popular',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most popular shows. Popularity is calculated using the rating percentage and the number of ratings.',
      operationId: 'Get popular shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ids: {
                        imdb: 'tt1439629',
                        slug: 'community',
                        tmdb: 18347,
                        trakt: 41,
                        tvdb: 94571,
                      },
                      title: 'Community',
                      year: 2009,
                    },
                    {
                      ids: {
                        imdb: 'tt1520211',
                        slug: 'the-walking-dead',
                        tmdb: 1402,
                        trakt: 2,
                        tvdb: 153021,
                      },
                      title: 'The Walking Dead',
                      year: 2010,
                    },
                    {
                      ids: {
                        imdb: 'tt0773262',
                        slug: 'dexter',
                        tmdb: 1405,
                        trakt: 19,
                        tvdb: 79349,
                      },
                      title: 'Dexter',
                      year: 2006,
                    },
                    {
                      ids: {
                        imdb: 'tt0096697',
                        slug: 'the-simpsons',
                        tmdb: 456,
                        trakt: 91,
                        tvdb: 71663,
                      },
                      title: 'The Simpsons',
                      year: 1989,
                    },
                    {
                      ids: {
                        imdb: 'tt0944947',
                        slug: 'game-of-thrones',
                        tmdb: 1399,
                        trakt: 353,
                        tvdb: 121361,
                      },
                      title: 'Game of Thrones',
                      year: 2011,
                    },
                    {
                      ids: { imdb: 'tt0411008', slug: 'lost', tmdb: 4607, trakt: 511, tvdb: 73739 },
                      title: 'Lost',
                      year: 2004,
                    },
                    {
                      ids: { imdb: 'tt0285331', slug: '24', tmdb: 1973, trakt: 460, tvdb: 76290 },
                      title: '24',
                      year: 2001,
                    },
                    {
                      ids: {
                        imdb: 'tt0407362',
                        slug: 'battlestar-galactica',
                        tmdb: 1972,
                        trakt: 331,
                        tvdb: 73545,
                      },
                      title: 'Battlestar Galactica',
                      year: 2005,
                    },
                    {
                      ids: {
                        imdb: 'tt0903747',
                        slug: 'breaking-bad',
                        tmdb: 1396,
                        trakt: 1,
                        tvdb: 81189,
                      },
                      title: 'Breaking Bad',
                      year: 2008,
                    },
                    {
                      ids: {
                        imdb: 'tt0303461',
                        slug: 'firefly',
                        tmdb: 1437,
                        trakt: 329,
                        tvdb: 78874,
                      },
                      title: 'Firefly',
                      year: 2002,
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get popular shows',
      tags: ['Shows'],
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
    '/shows/recommended/:period',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most recommended shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most recommended shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      show: {
                        ids: {
                          imdb: 'tt0898266',
                          slug: 'the-big-bang-theory',
                          tmdb: 1418,
                          trakt: 1409,
                          tvdb: 80379,
                        },
                        title: 'The Big Bang Theory',
                        year: 2007,
                      },
                      user_count: 155291,
                    },
                    {
                      show: {
                        ids: {
                          imdb: 'tt0413573',
                          slug: 'grey-s-anatomy',
                          tmdb: 1416,
                          trakt: 1407,
                          tvdb: 73762,
                        },
                        title: "Grey's Anatomy",
                        year: 2005,
                      },
                      user_count: 46170,
                    },
                    {
                      show: {
                        ids: {
                          imdb: 'tt0944947',
                          slug: 'game-of-thrones',
                          tmdb: 1399,
                          trakt: 1390,
                          tvdb: 121361,
                        },
                        title: 'Game of Thrones',
                        year: 2011,
                      },
                      user_count: 203742,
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
      summary: 'Get the most recommended shows',
      tags: ['Shows'],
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
    '/shows/trending',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns all shows being watched right now. Shows with the most users are returned first.',
      operationId: 'Get trending shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      show: {
                        ids: {
                          imdb: 'tt0903747',
                          slug: 'breaking-bad',
                          tmdb: 1396,
                          trakt: 1,
                          tvdb: 81189,
                        },
                        title: 'Breaking Bad',
                        year: 2008,
                      },
                      watchers: 541,
                    },
                    {
                      show: {
                        ids: {
                          imdb: 'tt1520211',
                          slug: 'the-walking-dead',
                          tmdb: 1402,
                          trakt: 2,
                          tvdb: 153021,
                        },
                        title: 'The Walking Dead',
                        year: 2010,
                      },
                      watchers: 432,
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
      summary: 'Get trending shows',
      tags: ['Shows'],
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
    '/shows/updates/id/:start_date',
    describeRoute({
      description:
        '#### &#128196; Pagination\n\nReturns all show Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated show Trakt IDs',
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
      summary: 'Get recently updated show Trakt IDs',
      tags: ['Shows'],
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
    '/shows/updates/:start_date',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all shows updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      show: {
                        ids: {
                          imdb: 'tt0903747',
                          slug: 'breaking-bad',
                          tmdb: 1396,
                          trakt: 1,
                          tvdb: 81189,
                        },
                        title: 'Breaking Bad',
                        year: 2008,
                      },
                      updated_at: '2014-09-22T21:56:03.000Z',
                    },
                    {
                      show: {
                        ids: {
                          imdb: 'tt1520211',
                          slug: 'the-walking-dead',
                          tmdb: 1402,
                          trakt: 2,
                          tvdb: 153021,
                        },
                        title: 'The Walking Dead',
                        year: 2010,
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
      summary: 'Get recently updated shows',
      tags: ['Shows'],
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
    '/shows/watched/:period',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nReturns the most watched (unique users) shows in the specified time `period`, defaulting to `weekly`. All stats are relative to the specific time `period`.',
      operationId: 'Get the most watched shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      collected_count: 2436824,
                      collector_count: 73224,
                      play_count: 8784154,
                      show: {
                        ids: {
                          imdb: 'tt0944947',
                          slug: 'game-of-thrones',
                          tmdb: 1399,
                          trakt: 1390,
                          tvdb: 121361,
                        },
                        title: 'Game of Thrones',
                        year: 2011,
                      },
                      watcher_count: 203742,
                    },
                    {
                      collected_count: 2423833,
                      collector_count: 57617,
                      play_count: 9945882,
                      show: {
                        ids: {
                          imdb: 'tt1520211',
                          slug: 'the-walking-dead',
                          tmdb: 1402,
                          trakt: 1393,
                          tvdb: 153021,
                        },
                        title: 'The Walking Dead',
                        year: 2010,
                      },
                      watcher_count: 163097,
                    },
                    {
                      collected_count: 6635583,
                      collector_count: 54953,
                      play_count: 23542030,
                      show: {
                        ids: {
                          imdb: 'tt0898266',
                          slug: 'the-big-bang-theory',
                          tmdb: 1418,
                          trakt: 1409,
                          tvdb: 80379,
                        },
                        title: 'The Big Bang Theory',
                        year: 2007,
                      },
                      watcher_count: 155291,
                    },
                    {
                      collected_count: 2471061,
                      collector_count: 49385,
                      play_count: 8576210,
                      show: {
                        ids: {
                          imdb: 'tt0903747',
                          slug: 'breaking-bad',
                          tmdb: 1396,
                          trakt: 1388,
                          tvdb: 81189,
                        },
                        title: 'Breaking Bad',
                        year: 2008,
                      },
                      watcher_count: 140725,
                    },
                    {
                      collected_count: 1856666,
                      collector_count: 43351,
                      play_count: 6173692,
                      show: {
                        ids: {
                          imdb: 'tt2193021',
                          slug: 'arrow',
                          tmdb: 1412,
                          trakt: 1403,
                          tvdb: 257655,
                        },
                        title: 'Arrow',
                        year: 2012,
                      },
                      watcher_count: 123797,
                    },
                    {
                      collected_count: 4529880,
                      collector_count: 32335,
                      play_count: 19787304,
                      show: {
                        ids: {
                          imdb: 'tt0460649',
                          slug: 'how-i-met-your-mother',
                          tmdb: 1100,
                          trakt: 1095,
                          tvdb: 75760,
                        },
                        title: 'How I Met Your Mother',
                        year: 2005,
                      },
                      watcher_count: 100242,
                    },
                    {
                      collected_count: 260713,
                      collector_count: 34077,
                      play_count: 912066,
                      show: {
                        ids: {
                          imdb: 'tt1475582',
                          slug: 'sherlock',
                          tmdb: 19885,
                          trakt: 19792,
                          tvdb: 176941,
                        },
                        title: 'Sherlock',
                        year: 2010,
                      },
                      watcher_count: 94282,
                    },
                    {
                      collected_count: 1299956,
                      collector_count: 39724,
                      play_count: 3375660,
                      show: {
                        ids: {
                          imdb: 'tt1796960',
                          slug: 'homeland',
                          tmdb: 1407,
                          trakt: 1398,
                          tvdb: 247897,
                        },
                        title: 'Homeland',
                        year: 2011,
                      },
                      watcher_count: 89242,
                    },
                    {
                      collected_count: 2239477,
                      collector_count: 33424,
                      play_count: 7799337,
                      show: {
                        ids: {
                          imdb: 'tt0773262',
                          slug: 'dexter',
                          tmdb: 1405,
                          trakt: 1396,
                          tvdb: 79349,
                        },
                        title: 'Dexter',
                        year: 2006,
                      },
                      watcher_count: 87059,
                    },
                    {
                      collected_count: 881552,
                      collector_count: 31982,
                      play_count: 2795758,
                      show: {
                        ids: {
                          imdb: 'tt2364582',
                          slug: 'marvel-s-agents-of-s-h-i-e-l-d',
                          tmdb: 1403,
                          trakt: 1394,
                          tvdb: 263365,
                        },
                        title: "Marvel's Agents of S.H.I.E.L.D.",
                        year: 2013,
                      },
                      watcher_count: 83087,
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
      summary: 'Get the most watched shows',
      tags: ['Shows'],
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
    '/shows/:id',
    describeRoute({
      description:
        "#### &#10024; Extended Info\n\nReturns a single shows's details. If you request extended info, the `airs` object is relative to the show's country. You can use the `day`, `time`, and `timezone` to construct your own date then convert it to whatever timezone your user is in.\n\n**Note:** When getting `full` extended info, the `status` field can have a value of `returning series` (airing right now),  `continuing` (airing right now), `in production` (airing soon), `planned` (in development), `upcoming` (in development),  `pilot`, `canceled`, or `ended`.",
      operationId: 'Get a single show',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    aired_episodes: 50,
                    airs: { day: 'Sunday', time: '21:00', timezone: 'America/New_York' },
                    available_translations: [
                      'en',
                      'tr',
                      'sk',
                      'de',
                      'ru',
                      'fr',
                      'hu',
                      'zh',
                      'el',
                      'pt',
                      'es',
                      'bg',
                      'ro',
                      'it',
                      'ko',
                      'he',
                      'nl',
                      'pl',
                    ],
                    certification: 'TV-MA',
                    comment_count: 92,
                    country: 'us',
                    first_aired: '2011-04-18T01:00:00.000Z',
                    genres: ['drama', 'fantasy'],
                    homepage: 'http://www.hbo.com/game-of-thrones/index.html',
                    ids: {
                      imdb: 'tt0944947',
                      slug: 'game-of-thrones',
                      tmdb: 1399,
                      trakt: 353,
                      tvdb: 121361,
                    },
                    language: 'en',
                    network: 'HBO',
                    overview:
                      "Game of Thrones is an American fantasy drama television series created for HBO by David Benioff and D. B. Weiss. It is an adaptation of A Song of Ice and Fire, George R. R. Martin's series of fantasy novels, the first of which is titled A Game of Thrones.\n\nThe series, set on the fictional continents of Westeros and Essos at the end of a decade-long summer, interweaves several plot lines. The first follows the members of several noble houses in a civil war for the Iron Throne of the Seven Kingdoms; the second covers the rising threat of the impending winter and the mythical creatures of the North; the third chronicles the attempts of the exiled last scion of the realm's deposed dynasty to reclaim the throne. Through its morally ambiguous characters, the series explores the issues of social hierarchy, religion, loyalty, corruption, sexuality, civil war, crime, and punishment.",
                    rating: 9,
                    runtime: 60,
                    status: 'returning series',
                    title: 'Game of Thrones',
                    trailer: null,
                    updated_at: '2014-08-22T08:32:06.000Z',
                    votes: 111,
                    year: 2011,
                  },
                },
              },
            },
          },
          description: '```\n/shows/game-of-thrones?extended=full\n```',
          headers: {},
        },
      },
      summary: 'Get a single show',
      tags: ['Shows'],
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
    '/shows/:id/aliases',
    describeRoute({
      description:
        'Returns all title aliases for a show.  Includes country where name is different.',
      operationId: 'Get all show aliases',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { country: 'tw', title: '冰與火之歌：權力遊戲' },
                    { country: 'br', title: 'A Guerra dos Tronos' },
                    { country: 'de', title: 'Game of Thrones- Das Lied von Eis und Feuer' },
                    { country: 'gr', title: 'Παιχνίδι Του Στέμματος' },
                    { country: 'de', title: 'Game of Thrones - Das Lied von Eis und Feuer' },
                    { country: 'fr', title: 'Le Trône de fer' },
                    { country: 'ro', title: 'Urzeala Tronurilor' },
                    { country: 'sa', title: 'صراع العروش' },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all show aliases',
      tags: ['Shows'],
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
    '/shows/:id/certifications',
    describeRoute({
      description: 'Returns all content certifications for a show, including the country.',
      operationId: 'Get all show certifications',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { certification: 'TV-MA', country: 'us' },
                    { certification: '12', country: 'de' },
                    { certification: '15', country: 'kr' },
                    { certification: '15', country: 'gb' },
                    { certification: '16', country: 'br' },
                    { certification: '12', country: 'nl' },
                    { certification: '18', country: 'pt' },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all show certifications',
      tags: ['Shows'],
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
    '/shows/:id/comments/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a show. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, most `plays`, and highest `watched` percentage.',
      operationId: 'Get all show comments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: 'Great show!',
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
      summary: 'Get all show comments',
      tags: ['Shows'],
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
            Type.Literal('watched'),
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
    '/shows/:id/last_episode',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns the most recently aired episode. If no episode is found, a `204` HTTP status code will be returned.',
      operationId: 'Get last episode',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ids: { imdb: 'tt4283094', tmdb: 1187405, trakt: 1989031, tvdb: 5624261 },
                    number: 10,
                    season: 6,
                    title: 'The Winds of Winter',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get last episode',
      tags: ['Shows'],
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
    '/shows/:id/lists/:type/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this show. By default, `personal` lists are returned sorted by the most `popular`.',
      operationId: 'Get lists containing this show',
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
      summary: 'Get lists containing this show',
      tags: ['Shows'],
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
    '/shows/:id/next_episode',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns the next scheduled to air episode. If no episode is found, a `204` HTTP status code will be returned.',
      operationId: 'Get next episode',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ids: { imdb: null, tmdb: null, trakt: 2279059, tvdb: 5773656 },
                    number: 1,
                    season: 7,
                    title: 'TBA',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get next episode',
      tags: ['Shows'],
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
    '/shows/:id/people',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a show, including the `episode_count` for which they appears. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, `editing`, and `created  by` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in at least 1 episode of the show.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      operationId: 'Get all people for a show',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    cast: [
                      {
                        characters: ['Daenerys Targaryen'],
                        episode_count: 73,
                        person: {
                          ids: {
                            imdb: 'nm3592338',
                            slug: 'emilia-clarke',
                            tmdb: 1223786,
                            trakt: 2332,
                            tvrage: null,
                          },
                          name: 'Emilia Clarke',
                        },
                      },
                      {
                        characters: ['Varys'],
                        episode_count: 73,
                        person: {
                          ids: {
                            imdb: 'nm0384152',
                            slug: 'conleth-hill',
                            tmdb: 84423,
                            trakt: 4428,
                            tvrage: null,
                          },
                          name: 'Conleth Hill',
                        },
                      },
                      {
                        characters: ['Tyrion Lannister'],
                        episode_count: 73,
                        person: {
                          ids: {
                            imdb: 'nm0227759',
                            slug: 'peter-dinklage',
                            tmdb: 22970,
                            trakt: 2329,
                            tvrage: 34516,
                          },
                          name: 'Peter Dinklage',
                        },
                      },
                    ],
                    crew: {
                      art: [
                        {
                          episode_count: 30,
                          jobs: ['Production Design'],
                          person: {
                            ids: {
                              imdb: 'nm0413541',
                              slug: 'gemma-jackson',
                              tmdb: 9153,
                              trakt: 17454,
                              tvrage: null,
                            },
                            name: 'Gemma Jackson',
                          },
                        },
                        {
                          episode_count: 20,
                          jobs: ['Art Direction'],
                          person: {
                            ids: {
                              imdb: 'nm0255797',
                              slug: 'philip-elton',
                              tmdb: 80424,
                              trakt: 13414,
                              tvrage: null,
                            },
                            name: 'Philip Elton',
                          },
                        },
                      ],
                      'costume & make-up': [
                        {
                          episode_count: 63,
                          jobs: ['Costume Design'],
                          person: {
                            ids: {
                              imdb: 'nm0163449',
                              slug: 'michele-clapton',
                              tmdb: 50953,
                              trakt: 5019,
                              tvrage: null,
                            },
                            name: 'Michele Clapton',
                          },
                        },
                      ],
                      directing: [
                        {
                          episode_count: 9,
                          jobs: ['Director'],
                          person: {
                            ids: {
                              imdb: 'nm0638354',
                              slug: 'david-nutter',
                              tmdb: 33316,
                              trakt: 346,
                              tvrage: 373,
                            },
                            name: 'David Nutter',
                          },
                        },
                        {
                          episode_count: 7,
                          jobs: ['Director'],
                          person: {
                            ids: {
                              imdb: 'nm0851930',
                              slug: 'alan-taylor',
                              tmdb: 47005,
                              trakt: 17457,
                              tvrage: null,
                            },
                            name: 'Alan Taylor',
                          },
                        },
                      ],
                      production: [
                        {
                          episode_count: 73,
                          jobs: ['Co-Executive Producer'],
                          person: {
                            ids: {
                              imdb: 'nm0552333',
                              slug: 'george-r-r-martin',
                              tmdb: 237053,
                              trakt: 5020,
                              tvrage: 79951,
                            },
                            name: 'George R. R. Martin',
                          },
                        },
                        {
                          episode_count: 73,
                          jobs: ['Executive Producer'],
                          person: {
                            ids: {
                              imdb: 'nm1888967',
                              slug: 'd-b-weiss',
                              tmdb: 228068,
                              trakt: 17443,
                              tvrage: null,
                            },
                            name: 'D. B. Weiss',
                          },
                        },
                      ],
                      sound: [
                        {
                          episode_count: 73,
                          jobs: ['Original Music Composer'],
                          person: {
                            ids: {
                              imdb: 'nm1014697',
                              slug: 'ramin-djawadi',
                              tmdb: 10851,
                              trakt: 3698,
                              tvrage: null,
                            },
                            name: 'Ramin Djawadi',
                          },
                        },
                        {
                          episode_count: 40,
                          jobs: ['Sound Designer'],
                          person: {
                            ids: {
                              imdb: 'nm0265584',
                              slug: 'paula-fairfield',
                              tmdb: 85960,
                              trakt: 17461,
                              tvrage: null,
                            },
                            name: 'Paula Fairfield',
                          },
                        },
                      ],
                      'visual effects': [
                        {
                          episode_count: 10,
                          jobs: ['Visual Effects'],
                          person: {
                            ids: {
                              imdb: 'nm2108603',
                              slug: 'jeremy-stewart',
                              tmdb: 1463785,
                              trakt: 5018,
                              tvrage: null,
                            },
                            name: 'Jeremy Stewart',
                          },
                        },
                      ],
                      writing: [
                        {
                          episode_count: 73,
                          jobs: ['Novel'],
                          person: {
                            ids: {
                              imdb: 'nm0552333',
                              slug: 'george-r-r-martin',
                              tmdb: 237053,
                              trakt: 5020,
                              tvrage: 79951,
                            },
                            name: 'George R. R. Martin',
                          },
                        },
                      ],
                    },
                    guest_stars: [
                      {
                        characters: ['Podrick Payne'],
                        episode_count: 33,
                        person: {
                          ids: {
                            imdb: 'nm4535552',
                            slug: 'daniel-portman',
                            tmdb: 1034702,
                            trakt: 13094,
                            tvrage: null,
                          },
                          name: 'Daniel Portman',
                        },
                      },
                      {
                        characters: ['Eddison Tollett'],
                        episode_count: 32,
                        person: {
                          ids: {
                            imdb: 'nm0174005',
                            slug: 'ben-crompton',
                            tmdb: 72315,
                            trakt: 1782,
                            tvrage: null,
                          },
                          name: 'Ben Crompton',
                        },
                      },
                      {
                        characters: ['Grand Maester Pycelle'],
                        episode_count: 31,
                        person: {
                          ids: {
                            imdb: 'nm0002103',
                            slug: 'julian-glover',
                            tmdb: 740,
                            trakt: 2654,
                            tvrage: 41261,
                          },
                          name: 'Julian Glover',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
          description: '```\n/shows/game-of-thrones/people?extended=guest_stars\n```',
          headers: {},
        },
      },
      summary: 'Get all people for a show',
      tags: ['Shows'],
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
    '/shows/:id/progress/collection',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nReturns collection progress for a show including details on all aired seasons and episodes. The `next_episode` will be the next episode the user should collect, if there are no upcoming episodes it will be set to `null`.\n\nBy default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the `hidden` flag to `true`.\n\nBy default, specials will be excluded from the response. Set the `specials` flag to `true` to include season 0 and adjust the stats accordingly. If you'd like to include specials, but not adjust the stats, set `count_specials` to `false`.\n\nBy default, the `last_episode` and `next_episode` are calculated using the last `aired` episode the user has collected, even if they've collected older episodes more recently. To use their last collected episode for these calculations, set the `last_activity` flag to `collected`.\n\n**Note:** Only aired episodes are used to calculate progress. Episodes in the future or without an air date are ignored.",
      operationId: 'Get show collection progress',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    aired: 8,
                    completed: 6,
                    hidden_seasons: [
                      { ids: { tmdb: 53334, trakt: 3051, tvdb: 498968 }, number: 2 },
                    ],
                    last_collected_at: '2015-03-21T19:03:58.000Z',
                    last_episode: {
                      ids: { imdb: null, tmdb: null, trakt: 62314, tvdb: 4849872 },
                      number: 6,
                      season: 1,
                      title: 'Fire',
                    },
                    next_episode: {
                      ids: { imdb: null, tmdb: null, trakt: 62315, tvdb: 4849873 },
                      number: 7,
                      season: 1,
                      title: 'Water',
                    },
                    seasons: [
                      {
                        aired: 8,
                        completed: 6,
                        episodes: [
                          { collected_at: '2015-03-21T19:03:58.000Z', completed: true, number: 1 },
                          { collected_at: '2015-03-21T19:03:58.000Z', completed: true, number: 2 },
                          { collected_at: '2015-03-21T19:03:58.000Z', completed: true, number: 3 },
                          { collected_at: '2015-03-21T19:03:58.000Z', completed: true, number: 4 },
                          { collected_at: '2015-03-21T19:03:58.000Z', completed: true, number: 5 },
                          { collected_at: '2015-03-21T19:03:58.000Z', completed: true, number: 6 },
                          { collected_at: null, completed: false, number: 7 },
                          { collected_at: null, completed: false, number: 8 },
                        ],
                        number: 1,
                        title: 'The first Hodor.',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get show collection progress',
      tags: ['Shows'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          hidden: Type.Optional(Type.String()),
          specials: Type.Optional(Type.String()),
          count_specials: Type.Optional(Type.String()),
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
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Literal('aired'), Type.Literal('collected')])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shows/:id/progress/watched',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nReturns watched progress for a show including details on all aired seasons and episodes. The `next_episode` will be the next episode the user should watch, if there are no upcoming episodes it will be set to `null`. If not `null`, the `reset_at` date is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.\n\nBy default, any hidden seasons will be removed from the response and stats. To include these and adjust the completion stats, set the `hidden` flag to `true`.\n\nBy default, specials will be excluded from the response. Set the `specials` flag to `true` to include season 0 and adjust the stats accordingly. If you'd like to include specials, but not adjust the stats, set `count_specials` to `false`.\n\nBy default, the `last_episode` and `next_episode` are calculated using the last `aired` episode the user has watched, even if they've watched older episodes more recently. To use their last watched episode for these calculations, set the `last_activity` flag to `watched`.\n\n**Note:** Only aired episodes are used to calculate progress. Episodes in the future or without an air date are ignored.",
      operationId: 'Get show watched progress',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    aired: 8,
                    completed: 6,
                    hidden_seasons: [
                      { ids: { tmdb: 53334, trakt: 3051, tvdb: 498968 }, number: 2 },
                    ],
                    last_episode: {
                      ids: { imdb: null, tmdb: null, trakt: 62314, tvdb: 4849872 },
                      number: 6,
                      season: 1,
                      title: 'Fire',
                    },
                    last_watched_at: '2015-03-21T19:03:58.000Z',
                    next_episode: {
                      ids: { imdb: null, tmdb: null, trakt: 62315, tvdb: 4849873 },
                      number: 7,
                      season: 1,
                      title: 'Water',
                    },
                    reset_at: null,
                    seasons: [
                      {
                        aired: 8,
                        completed: 6,
                        episodes: [
                          {
                            completed: true,
                            last_watched_at: '2015-03-21T19:03:58.000Z',
                            number: 1,
                          },
                          {
                            completed: true,
                            last_watched_at: '2015-03-21T19:03:58.000Z',
                            number: 2,
                          },
                          {
                            completed: true,
                            last_watched_at: '2015-03-21T19:03:58.000Z',
                            number: 3,
                          },
                          {
                            completed: true,
                            last_watched_at: '2015-03-21T19:03:58.000Z',
                            number: 4,
                          },
                          {
                            completed: true,
                            last_watched_at: '2015-03-21T19:03:58.000Z',
                            number: 5,
                          },
                          {
                            completed: true,
                            last_watched_at: '2015-03-21T19:03:58.000Z',
                            number: 6,
                          },
                          { completed: false, last_watched_at: null, number: 7 },
                          { completed: false, last_watched_at: null, number: 8 },
                        ],
                        number: 1,
                        title: 'The first Hodor.',
                      },
                    ],
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get show watched progress',
      tags: ['Shows'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          hidden: Type.Optional(Type.String()),
          specials: Type.Optional(Type.String()),
          count_specials: Type.Optional(Type.String()),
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
    validator(
      'json',
      toStandardSchemaV1(Type.Union([Type.Literal('aired'), Type.Literal('watched')])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shows/:id/progress/watched/reset',
    describeRoute({
      description:
        "#### &#128274; OAuth Required 🔥 VIP Only\n\nReset a show's progress when the user started re-watching the show. You can optionally specify the `reset_at` date to have it calculate progress from that specific date onwards.",
      operationId: 'Reset show progress',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { reset_at: '2021-07-01T00:00:000Z' } } },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Reset show progress',
      tags: ['Shows'],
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
  .delete(
    '/shows/:id/progress/watched/reset',
    describeRoute({
      description:
        '#### &#128274; OAuth Required 🔥 VIP Only\n\nUndo the reset and have watched progress use all watched history for the show.',
      operationId: 'Undo reset show progress',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Undo reset show progress',
      tags: ['Shows'],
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
    '/shows/:id/ratings',
    describeRoute({
      description: 'Returns rating (between 0 and 10) and distribution for a show.',
      operationId: 'Get show ratings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    distribution: {
                      '1': 320,
                      '2': 77,
                      '3': 73,
                      '4': 131,
                      '5': 300,
                      '6': 514,
                      '7': 1560,
                      '8': 4399,
                      '9': 9648,
                      '10': 34042,
                    },
                    rating: 9.38363,
                    votes: 51065,
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get show ratings',
      tags: ['Shows'],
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
    '/shows/:id/related',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns related and similar shows.',
      operationId: 'Get related shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ids: {
                        imdb: 'tt0407362',
                        slug: 'battlestar-galactica',
                        tmdb: 1972,
                        trakt: 331,
                        tvdb: 73545,
                      },
                      title: 'Battlestar Galactica',
                      year: 2005,
                    },
                    {
                      ids: {
                        imdb: 'tt0944947',
                        slug: 'game-of-thrones',
                        tmdb: 1399,
                        trakt: 353,
                        tvdb: 121361,
                      },
                      title: 'Game of Thrones',
                      year: 2011,
                    },
                    {
                      ids: {
                        imdb: 'tt0303461',
                        slug: 'firefly',
                        tmdb: 1437,
                        trakt: 329,
                        tvdb: 78874,
                      },
                      title: 'Firefly',
                      year: 2002,
                    },
                    {
                      ids: {
                        imdb: 'tt1870479',
                        slug: 'the-newsroom',
                        tmdb: 15621,
                        trakt: 497,
                        tvdb: 256227,
                      },
                      title: 'The Newsroom',
                      year: 2012,
                    },
                    {
                      ids: {
                        imdb: 'tt1135300',
                        slug: 'dollhouse',
                        tmdb: 14956,
                        trakt: 395,
                        tvdb: 82046,
                      },
                      title: 'Dollhouse',
                      year: 2009,
                    },
                    {
                      ids: {
                        imdb: 'tt1124373',
                        slug: 'sons-of-anarchy',
                        tmdb: 1409,
                        trakt: 23,
                        tvdb: 82696,
                      },
                      title: 'Sons of Anarchy',
                      year: 2008,
                    },
                    {
                      ids: {
                        imdb: 'tt2243973',
                        slug: 'hannibal',
                        tmdb: 40008,
                        trakt: 567,
                        tvdb: 259063,
                      },
                      title: 'Hannibal',
                      year: 2013,
                    },
                    {
                      ids: {
                        imdb: 'tt0844441',
                        slug: 'true-blood',
                        tmdb: 10545,
                        trakt: 122,
                        tvdb: 82283,
                      },
                      title: 'True Blood',
                      year: 2008,
                    },
                    {
                      ids: {
                        imdb: 'tt1520211',
                        slug: 'the-walking-dead',
                        tmdb: 1402,
                        trakt: 2,
                        tvdb: 153021,
                      },
                      title: 'The Walking Dead',
                      year: 2010,
                    },
                    {
                      ids: {
                        imdb: 'tt0286486',
                        slug: 'the-shield',
                        tmdb: 1414,
                        trakt: 486,
                        tvdb: 78261,
                      },
                      title: 'The Shield',
                      year: 2002,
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
      summary: 'Get related shows',
      tags: ['Shows'],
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
    '/shows/:id/seasons',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all seasons for a show including the number of episodes in each season.\n\n#### Episodes\n\nIf you add `?extended=episodes` to the URL, it will return all episodes for all seasons.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      operationId: 'Get all seasons for a show',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      episodes: [
                        {
                          ids: { imdb: '', tmdb: 63087, trakt: 36430, tvdb: 3226241 },
                          number: 1,
                          season: 0,
                          title: 'Inside Game of Thrones',
                        },
                        {
                          ids: { imdb: '', tmdb: 63086, trakt: 36431, tvdb: 4045941 },
                          number: 2,
                          season: 0,
                          title: '15-Minute Preview',
                        },
                        {
                          ids: { imdb: '', tmdb: 63088, trakt: 36432, tvdb: 4073401 },
                          number: 3,
                          season: 0,
                          title: 'Making Game of Thrones',
                        },
                        {
                          ids: { imdb: '', tmdb: 63089, trakt: 36433, tvdb: 4082317 },
                          number: 4,
                          season: 0,
                          title: 'El Juego Comienza',
                        },
                        {
                          ids: { imdb: '', tmdb: 63090, trakt: 36434, tvdb: 4138149 },
                          number: 5,
                          season: 0,
                          title: '2011 Comic Con Panel',
                        },
                        {
                          ids: { imdb: '', tmdb: 63091, trakt: 36435, tvdb: 4292422 },
                          number: 6,
                          season: 0,
                          title: 'You Win or You Die',
                        },
                        {
                          ids: { imdb: '', tmdb: 63092, trakt: 36436, tvdb: 4517457 },
                          number: 7,
                          season: 0,
                          title: 'A Gathering Storm',
                        },
                        {
                          ids: { imdb: '', tmdb: 63093, trakt: 36437, tvdb: 4576208 },
                          number: 8,
                          season: 0,
                          title: 'Politics of Marriage',
                        },
                        {
                          ids: { imdb: '', tmdb: 974558, trakt: 36438, tvdb: 4779102 },
                          number: 9,
                          season: 0,
                          title: 'Ice and Fire: A Foreshadowing',
                        },
                        {
                          ids: { imdb: '', tmdb: 974559, trakt: 36439, tvdb: 4824480 },
                          number: 10,
                          season: 0,
                          title: 'The Politics of Power: A Look Back at Season 3',
                        },
                      ],
                      ids: { tmdb: 3627, trakt: 2145, tvdb: 137481 },
                      number: 0,
                    },
                    {
                      episodes: [
                        {
                          ids: { imdb: 'tt1480055', tmdb: 63056, trakt: 36440, tvdb: 3254641 },
                          number: 1,
                          season: 1,
                          title: 'Winter Is Coming',
                        },
                        {
                          ids: { imdb: 'tt1668746', tmdb: 63057, trakt: 36441, tvdb: 3436411 },
                          number: 2,
                          season: 1,
                          title: 'The Kingsroad',
                        },
                        {
                          ids: { imdb: 'tt1829962', tmdb: 63058, trakt: 36442, tvdb: 3436421 },
                          number: 3,
                          season: 1,
                          title: 'Lord Snow',
                        },
                        {
                          ids: { imdb: 'tt1829963', tmdb: 63059, trakt: 36443, tvdb: 3436431 },
                          number: 4,
                          season: 1,
                          title: 'Cripples, Bastards, and Broken Things',
                        },
                        {
                          ids: { imdb: 'tt1829964', tmdb: 63060, trakt: 36444, tvdb: 3436441 },
                          number: 5,
                          season: 1,
                          title: 'The Wolf and the Lion',
                        },
                        {
                          ids: { imdb: 'tt1837862', tmdb: 63061, trakt: 36445, tvdb: 3436451 },
                          number: 6,
                          season: 1,
                          title: 'A Golden Crown',
                        },
                        {
                          ids: { imdb: 'tt1837863', tmdb: 63062, trakt: 36446, tvdb: 3436461 },
                          number: 7,
                          season: 1,
                          title: 'You Win or You Die',
                        },
                        {
                          ids: { imdb: 'tt1837864', tmdb: 63063, trakt: 36447, tvdb: 3360391 },
                          number: 8,
                          season: 1,
                          title: 'The Pointy End',
                        },
                        {
                          ids: { imdb: 'tt1851398', tmdb: 63064, trakt: 36448, tvdb: 4063481 },
                          number: 9,
                          season: 1,
                          title: 'Baelor',
                        },
                        {
                          ids: { imdb: 'tt1851397', tmdb: 63065, trakt: 36449, tvdb: 4063491 },
                          number: 10,
                          season: 1,
                          title: 'Fire and Blood',
                        },
                      ],
                      ids: { tmdb: 3624, trakt: 2146, tvdb: 364731 },
                      number: 1,
                    },
                    {
                      episodes: [
                        {
                          ids: { imdb: 'tt1971833', tmdb: 63066, trakt: 36450, tvdb: 4161693 },
                          number: 1,
                          season: 2,
                          title: 'The North Remembers',
                        },
                        {
                          ids: { imdb: 'tt2069318', tmdb: 974430, trakt: 36451, tvdb: 4245771 },
                          number: 2,
                          season: 2,
                          title: 'The Night Lands',
                        },
                        {
                          ids: { imdb: 'tt2070135', tmdb: 63068, trakt: 36452, tvdb: 4245772 },
                          number: 3,
                          season: 2,
                          title: 'What is Dead May Never Die',
                        },
                        {
                          ids: { imdb: 'tt2069319', tmdb: 63069, trakt: 36453, tvdb: 4245773 },
                          number: 4,
                          season: 2,
                          title: 'Garden of Bones',
                        },
                        {
                          ids: { imdb: 'tt2074658', tmdb: 63070, trakt: 36454, tvdb: 4245774 },
                          number: 5,
                          season: 2,
                          title: 'The Ghost of Harrenhal',
                        },
                        {
                          ids: { imdb: 'tt2085238', tmdb: 63071, trakt: 36455, tvdb: 4245775 },
                          number: 6,
                          season: 2,
                          title: 'The Old Gods and the New',
                        },
                        {
                          ids: { imdb: 'tt2085239', tmdb: 63073, trakt: 36456, tvdb: 4245776 },
                          number: 7,
                          season: 2,
                          title: 'A Man Without Honor',
                        },
                        {
                          ids: { imdb: 'tt2085240', tmdb: 63074, trakt: 36457, tvdb: 4245777 },
                          number: 8,
                          season: 2,
                          title: 'The Prince of Winterfell',
                        },
                        {
                          ids: { imdb: 'tt2084342', tmdb: 63072, trakt: 36458, tvdb: 4245778 },
                          number: 9,
                          season: 2,
                          title: 'Blackwater',
                        },
                        {
                          ids: { imdb: 'tt2112510', tmdb: 63075, trakt: 36459, tvdb: 4245779 },
                          number: 10,
                          season: 2,
                          title: 'Valar Morghulis',
                        },
                      ],
                      ids: { tmdb: 3625, trakt: 2147, tvdb: 473271 },
                      number: 2,
                    },
                    {
                      episodes: [
                        {
                          ids: { imdb: 'tt2178782', tmdb: 63077, trakt: 36460, tvdb: 4293685 },
                          number: 1,
                          season: 3,
                          title: 'Valar Dohaeris',
                        },
                        {
                          ids: { imdb: 'tt2178772', tmdb: 63076, trakt: 36461, tvdb: 4517458 },
                          number: 2,
                          season: 3,
                          title: 'Dark Wings, Dark Words',
                        },
                        {
                          ids: { imdb: 'tt2178802', tmdb: 63078, trakt: 36462, tvdb: 4517459 },
                          number: 3,
                          season: 3,
                          title: 'Walk of Punishment',
                        },
                        {
                          ids: { imdb: 'tt2178798', tmdb: 63082, trakt: 36463, tvdb: 4517460 },
                          number: 4,
                          season: 3,
                          title: 'And Now His Watch Is Ended',
                        },
                        {
                          ids: { imdb: 'tt2178788', tmdb: 63083, trakt: 36464, tvdb: 4517461 },
                          number: 5,
                          season: 3,
                          title: 'Kissed by Fire',
                        },
                        {
                          ids: { imdb: 'tt2178812', tmdb: 63084, trakt: 36465, tvdb: 4517462 },
                          number: 6,
                          season: 3,
                          title: 'The Climb',
                        },
                        {
                          ids: { imdb: 'tt2178814', tmdb: 63081, trakt: 36466, tvdb: 4517463 },
                          number: 7,
                          season: 3,
                          title: 'The Bear and the Maiden Fair',
                        },
                        {
                          ids: { imdb: 'tt2178806', tmdb: 63085, trakt: 36467, tvdb: 4517464 },
                          number: 8,
                          season: 3,
                          title: 'Second Sons',
                        },
                        {
                          ids: { imdb: 'tt2178784', tmdb: 63080, trakt: 36468, tvdb: 4517465 },
                          number: 9,
                          season: 3,
                          title: 'The Rains of Castamere',
                        },
                        {
                          ids: { imdb: 'tt2178796', tmdb: 63079, trakt: 36469, tvdb: 4517466 },
                          number: 10,
                          season: 3,
                          title: 'Mhysa',
                        },
                      ],
                      ids: { tmdb: 3626, trakt: 2148, tvdb: 488434 },
                      number: 3,
                    },
                    {
                      episodes: [
                        {
                          ids: { imdb: 'tt2816136', tmdb: 973190, trakt: 36470, tvdb: 4721938 },
                          number: 1,
                          season: 4,
                          title: 'Two Swords',
                        },
                        {
                          ids: { imdb: 'tt2832378', tmdb: 973219, trakt: 36471, tvdb: 4801602 },
                          number: 2,
                          season: 4,
                          title: 'The Lion and the Rose',
                        },
                        {
                          ids: { imdb: 'tt2972426', tmdb: 63096, trakt: 36472, tvdb: 4615736 },
                          number: 3,
                          season: 4,
                          title: 'Breaker of Chains',
                        },
                        {
                          ids: { imdb: 'tt2972428', tmdb: 63097, trakt: 36473, tvdb: 4615737 },
                          number: 4,
                          season: 4,
                          title: 'Oathkeeper',
                        },
                        {
                          ids: { imdb: 'tt3060856', tmdb: 63098, trakt: 36474, tvdb: 4615738 },
                          number: 5,
                          season: 4,
                          title: 'First of His Name',
                        },
                        {
                          ids: { imdb: 'tt3060910', tmdb: 63099, trakt: 36475, tvdb: 4615739 },
                          number: 6,
                          season: 4,
                          title: 'The Laws of Gods and Men',
                        },
                        {
                          ids: { imdb: 'tt3060876', tmdb: 63100, trakt: 36476, tvdb: 4615740 },
                          number: 7,
                          season: 4,
                          title: 'Mockingbird',
                        },
                        {
                          ids: { imdb: 'tt3060782', tmdb: 63101, trakt: 36477, tvdb: 4615741 },
                          number: 8,
                          season: 4,
                          title: 'The Mountain and the Viper',
                        },
                        {
                          ids: { imdb: 'tt3060858', tmdb: 63102, trakt: 36478, tvdb: 4615742 },
                          number: 9,
                          season: 4,
                          title: 'The Watchers on the Wall',
                        },
                        {
                          ids: { imdb: 'tt3060860', tmdb: 63103, trakt: 36479, tvdb: 4615743 },
                          number: 10,
                          season: 4,
                          title: 'The Children',
                        },
                      ],
                      ids: { tmdb: 3628, trakt: 2149, tvdb: 522882 },
                      number: 4,
                    },
                    {
                      episodes: [
                        {
                          ids: { imdb: '', tmdb: 1001402, trakt: 63767, tvdb: null },
                          number: 1,
                          season: 5,
                          title: '5x1',
                        },
                      ],
                      ids: { tmdb: 62090, trakt: 3955, tvdb: null },
                      number: 5,
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/shows/game-of-thrones/seasons?extended=episodes\n```',
          headers: {},
        },
      },
      summary: 'Get all seasons for a show',
      tags: ['Seasons'],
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
    '/shows/:id/seasons/:season',
    describeRoute({
      description:
        "#### &#10024; Extended Info\n\nReturns all episodes for a specific season of a show.\n\n#### Translations\n\nIf you'd like to included translated episode titles and overviews in the response, include the `translations` parameter in the URL. Include all languages by setting the parameter to `all` or use a specific 2 digit country language code to further limit it.\n\n**Note:** This returns a lot of data, so please only use this parameter if you actually need it!",
      operationId: 'Get single season for a show',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ids: { imdb: 'tt1480055', tmdb: 63056, trakt: 456, tvdb: 3254641 },
                      number: 1,
                      season: 1,
                      title: 'Winter Is Coming',
                    },
                    {
                      ids: { imdb: 'tt1668746', tmdb: 63057, trakt: 457, tvdb: 3436411 },
                      number: 2,
                      season: 1,
                      title: 'The Kingsroad',
                    },
                    {
                      ids: { imdb: 'tt1829962', tmdb: 63058, trakt: 458, tvdb: 3436421 },
                      number: 3,
                      season: 1,
                      title: 'Lord Snow',
                    },
                    {
                      ids: { imdb: 'tt1829963', tmdb: 63059, trakt: 459, tvdb: 3436431 },
                      number: 4,
                      season: 1,
                      title: 'Cripples, Bastards, and Broken Things',
                    },
                    {
                      ids: { imdb: 'tt1829964', tmdb: 63060, trakt: 460, tvdb: 3436441 },
                      number: 5,
                      season: 1,
                      title: 'The Wolf and the Lion',
                    },
                    {
                      ids: { imdb: 'tt1837862', tmdb: 63061, trakt: 461, tvdb: 3436451 },
                      number: 6,
                      season: 1,
                      title: 'A Golden Crown',
                    },
                    {
                      ids: { imdb: 'tt1837863', tmdb: 63062, trakt: 462, tvdb: 3436461 },
                      number: 7,
                      season: 1,
                      title: 'You Win or You Die',
                    },
                    {
                      ids: { imdb: 'tt1837864', tmdb: 63063, trakt: 463, tvdb: 3360391 },
                      number: 8,
                      season: 1,
                      title: 'The Pointy End',
                    },
                    {
                      ids: { imdb: 'tt1851398', tmdb: 63064, trakt: 464, tvdb: 4063481 },
                      number: 9,
                      season: 1,
                      title: 'Baelor',
                    },
                    {
                      ids: { imdb: 'tt1851397', tmdb: 63065, trakt: 465, tvdb: 4063491 },
                      number: 10,
                      season: 1,
                      title: 'Fire and Blood',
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
      summary: 'Get single season for a show',
      tags: ['Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ translations: Type.Optional(Type.String()) })),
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
    '/shows/:id/seasons/:season/comments/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a season. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, most `plays`, and highest `watched` percentage.',
      operationId: 'Get all season comments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: 'Great season!',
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
      summary: 'Get all season comments',
      tags: ['Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          sort: Type.Union([
            Type.Literal('newest'),
            Type.Literal('oldest'),
            Type.Literal('likes'),
            Type.Literal('replies'),
            Type.Literal('highest'),
            Type.Literal('lowest'),
            Type.Literal('plays'),
            Type.Literal('watched'),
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
    '/shows/:id/seasons/:season/episodes/:episode',
    describeRoute({
      description:
        "#### &#10024; Extended Info\n\nReturns a single episode's details. All date and times are in UTC and were calculated using the episode's `air_date` and show's `country` and `air_time`.\n\n**Note:** If the `first_aired` is unknown, it will be set to `null`.",
      operationId: 'Get a single episode for a show',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    available_translations: ['en'],
                    comment_count: 92,
                    first_aired: '2011-04-18T01:00:00.000Z',
                    ids: { imdb: 'tt1480055', tmdb: 63056, trakt: 36440, tvdb: 3254641 },
                    number: 1,
                    number_abs: null,
                    overview:
                      'Ned Stark, Lord of Winterfell learns that his mentor, Jon Arryn, has died and that King Robert is on his way north to offer Ned Arryn’s position as the King’s Hand. Across the Narrow Sea in Pentos, Viserys Targaryen plans to wed his sister Daenerys to the nomadic Dothraki warrior leader, Khal Drogo to forge an alliance to take the throne.',
                    rating: 9,
                    runtime: 58,
                    season: 1,
                    title: 'Winter Is Coming',
                    updated_at: '2014-08-29T23:16:39.000Z',
                    votes: 111,
                  },
                },
              },
            },
          },
          description: '```\n/shows/game-of-thrones/seasons/1/episodes/1?extended=full\n```',
          headers: {},
        },
      },
      summary: 'Get a single episode for a show',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          episode: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/seasons/:season/episodes/:episode/comments/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for an episode. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, most `replies`, `highest` rated, `lowest` rated, and most `plays`.',
      operationId: 'Get all episode comments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: 'Great episode!',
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
      summary: 'Get all episode comments',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          episode: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/seasons/:season/episodes/:episode/lists/:type/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this episode. By default, `personal` lists are returned sorted by the most `popular`.',
      operationId: 'Get lists containing this episode',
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
      summary: 'Get lists containing this episode',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          episode: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          type: Type.Union([
            Type.Literal('all'),
            Type.Literal('personal'),
            Type.Literal('official'),
            Type.Literal('watchlists'),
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
    '/shows/:id/seasons/:season/episodes/:episode/people',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for an episode. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in the episode.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      operationId: 'Get all people for an episode',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    cast: [
                      {
                        characters: ['Daenerys Targaryen'],
                        person: {
                          ids: {
                            imdb: 'nm3592338',
                            slug: 'emilia-clarke',
                            tmdb: 1223786,
                            trakt: 2332,
                            tvrage: null,
                          },
                          name: 'Emilia Clarke',
                        },
                      },
                      {
                        characters: ['Jon Snow'],
                        person: {
                          ids: {
                            imdb: 'nm3229685',
                            slug: 'kit-harington',
                            tmdb: 239019,
                            trakt: 2333,
                            tvrage: null,
                          },
                          name: 'Kit Harington',
                        },
                      },
                      {
                        characters: ['Robert Baratheon'],
                        person: {
                          ids: {
                            imdb: 'nm0004692',
                            slug: 'mark-addy',
                            tmdb: 13633,
                            trakt: 17444,
                            tvrage: 37728,
                          },
                          name: 'Mark Addy',
                        },
                      },
                    ],
                    crew: {
                      camera: [
                        {
                          jobs: ['Director of Photography'],
                          person: {
                            ids: {
                              imdb: 'nm0002399',
                              slug: 'alik-sakharov',
                              tmdb: 1318704,
                              trakt: 17509,
                              tvrage: null,
                            },
                            name: 'Alik Sakharov',
                          },
                        },
                      ],
                      directing: [
                        {
                          jobs: ['Director'],
                          person: {
                            ids: {
                              imdb: 'nm0887700',
                              slug: 'tim-van-patten',
                              tmdb: 44797,
                              trakt: 17508,
                              tvrage: 47577,
                            },
                            name: 'Tim Van Patten',
                          },
                        },
                      ],
                      editing: [
                        {
                          jobs: ['Editor'],
                          person: {
                            ids: {
                              imdb: 'nm0653205',
                              slug: 'oral-norrie-ottey',
                              tmdb: 18077,
                              trakt: 17510,
                              tvrage: null,
                            },
                            name: 'Oral Norrie Ottey',
                          },
                        },
                      ],
                      writing: [
                        {
                          jobs: ['Writer'],
                          person: {
                            ids: {
                              imdb: 'nm1125275',
                              slug: 'david-benioff',
                              tmdb: 9813,
                              trakt: 2631,
                              tvrage: null,
                            },
                            name: 'David Benioff',
                          },
                        },
                        {
                          jobs: ['Writer'],
                          person: {
                            ids: {
                              imdb: 'nm1888967',
                              slug: 'd-b-weiss',
                              tmdb: 228068,
                              trakt: 17443,
                              tvrage: null,
                            },
                            name: 'D. B. Weiss',
                          },
                        },
                      ],
                    },
                    guest_stars: [
                      {
                        characters: ['Khal Drogo'],
                        person: {
                          ids: {
                            imdb: 'nm0597388',
                            slug: 'jason-momoa',
                            tmdb: 117642,
                            trakt: 5038,
                            tvrage: 35980,
                          },
                          name: 'Jason Momoa',
                        },
                      },
                      {
                        characters: ['Hodor'],
                        person: {
                          ids: {
                            imdb: null,
                            slug: 'kristian-nairn',
                            tmdb: 1223792,
                            trakt: 13075,
                            tvrage: null,
                          },
                          name: 'Kristian Nairn',
                        },
                      },
                      {
                        characters: ['Benjen Stark'],
                        person: {
                          ids: {
                            imdb: 'nm1152798',
                            slug: 'joseph-mawle',
                            tmdb: 119783,
                            trakt: 10613,
                            tvrage: null,
                          },
                          name: 'Joseph Mawle',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
          description:
            '```\n/shows/game-of-thrones/seasons/1/episodes/1/people?extended=guest_stars\n```',
          headers: {},
        },
      },
      summary: 'Get all people for an episode',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          episode: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/seasons/:season/episodes/:episode/ratings',
    describeRoute({
      description: 'Returns rating (between 0 and 10) and distribution for an episode.',
      operationId: 'Get episode ratings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    distribution: {
                      '1': 0,
                      '2': 0,
                      '3': 0,
                      '4': 0,
                      '5': 0,
                      '6': 0,
                      '7': 0,
                      '8': 0,
                      '9': 1,
                      '10': 2,
                    },
                    rating: 9,
                    votes: 3,
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get episode ratings',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          episode: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/seasons/:season/episodes/:episode/stats',
    describeRoute({
      description: 'Returns lots of episode stats.',
      operationId: 'Get episode stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    collected_episodes: 87991,
                    collectors: 12899,
                    comments: 115,
                    lists: 309,
                    plays: 37986,
                    votes: 25655,
                    watchers: 30521,
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get episode stats',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          episode: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/seasons/:season/episodes/:episode/translations/:language',
    describeRoute({
      description:
        'Returns all translations for an episode, including language and translated values for title and overview.',
      operationId: 'Get all episode translations',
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
                        "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
                      title: 'Winter Is Coming',
                    },
                    {
                      country: 'es',
                      language: 'es',
                      overview:
                        'El Lord Ned Stark está preocupado por los perturbantes reportes de un desertor del Nights Watch; El Rey Robert y los Lannisters llegan a Winterfell; el exiliado Viserys Targaryen forja una nueva y poderosa alianza.',
                      title: 'Se acerca el invierno',
                    },
                    {
                      country: 'tw',
                      language: 'zh',
                      overview:
                        '一名守夜人军团的逃兵在临冬城外被抓获，领主艾德（奈德）·史塔克下令将其处斩。奈德对绝境长城之外的形势忧心忡忡。行刑结束后，奈德回到城中，他的夫人凯特琳带来一个令人震惊的消息：奈德的良师益友、现任首相琼恩·艾林在都城离奇死亡，罗伯特国王正启程赶往北方，希望奈德接替琼恩·艾林出任国王之手。与此同时，在狭海对岸的潘托斯，韦赛里斯·坦格利安正计划与多斯拉克游牧民族的一位重要首领卓戈卡奥结盟，凭借多斯拉克人的力量夺回本属于他的铁王座。他妹妹丹妮莉斯的终身幸福成了他手中最重要的筹码。罗伯特国王带着瑟曦·兰尼斯特王后及兰尼斯特家族的重要成员抵达临冬城。他的随行人员包括：王后的弟弟詹姆和提力昂，他们一个英俊潇洒，一个却是侏儒；12岁的乔佛里王子，王位的继承人。奈德无法拒绝国王的盛情邀请，决定南下君临城帮助国王稳定国内局势。就在罗伯特和奈德动身之前，奈德的私生子琼恩·雪诺决定北上黑城堡加盟守夜人军团，对守夜人颇为好奇的提力昂打算和雪诺一同前往。厄运突然降临到奈德的次子布兰身上，奈德和琼恩都被迫推迟了行程。',
                      title: '凛冬将至',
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
      summary: 'Get all episode translations',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          episode: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          language: Type.String(),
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
    '/shows/:id/seasons/:season/episodes/:episode/watching',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all users watching this episode right now.',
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
      tags: ['Episodes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          episode: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/seasons/:season/lists/:type/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this season. By default, `personal` lists are returned sorted by the most `popular`.',
      operationId: 'Get lists containing this season',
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
      summary: 'Get lists containing this season',
      tags: ['Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          type: Type.Union([
            Type.Literal('all'),
            Type.Literal('personal'),
            Type.Literal('official'),
            Type.Literal('watchlists'),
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
    '/shows/:id/seasons/:season/people',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all `cast` and `crew` for a season, including the `episode_count` for which they appear. Each `cast` member will have a `characters` array and a standard `person` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions).. Each of those members will have a `jobs` array and a standard `person` object.\n\n#### Guest Stars\n\nIf you add `?extended=guest_stars` to the URL, it will return all guest stars that appeared in at least 1 episode of the season.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      operationId: 'Get all people for a season',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    cast: [
                      {
                        characters: ['Daenerys Targaryen'],
                        episode_count: 10,
                        person: {
                          ids: {
                            imdb: 'nm3592338',
                            slug: 'emilia-clarke',
                            tmdb: 1223786,
                            trakt: 2332,
                            tvrage: null,
                          },
                          name: 'Emilia Clarke',
                        },
                      },
                      {
                        characters: ['Jon Snow'],
                        episode_count: 10,
                        person: {
                          ids: {
                            imdb: 'nm3229685',
                            slug: 'kit-harington',
                            tmdb: 239019,
                            trakt: 2333,
                            tvrage: null,
                          },
                          name: 'Kit Harington',
                        },
                      },
                      {
                        characters: ['Robert Baratheon'],
                        episode_count: 10,
                        person: {
                          ids: {
                            imdb: 'nm0004692',
                            slug: 'mark-addy',
                            tmdb: 13633,
                            trakt: 17444,
                            tvrage: 37728,
                          },
                          name: 'Mark Addy',
                        },
                      },
                    ],
                    crew: {
                      art: [
                        {
                          episode_count: 10,
                          jobs: ['Set Decoration'],
                          person: {
                            ids: {
                              imdb: 'nm0731517',
                              slug: 'richard-roberts',
                              tmdb: 8410,
                              trakt: 6026,
                              tvrage: null,
                            },
                            name: 'Richard Roberts',
                          },
                        },
                        {
                          episode_count: 10,
                          jobs: ['Production Design'],
                          person: {
                            ids: {
                              imdb: 'nm0413541',
                              slug: 'gemma-jackson',
                              tmdb: 9153,
                              trakt: 17454,
                              tvrage: null,
                            },
                            name: 'Gemma Jackson',
                          },
                        },
                      ],
                      'costume & make-up': [
                        {
                          episode_count: 10,
                          jobs: ['Costume Design'],
                          person: {
                            ids: {
                              imdb: 'nm0163449',
                              slug: 'michele-clapton',
                              tmdb: 50953,
                              trakt: 5019,
                              tvrage: null,
                            },
                            name: 'Michele Clapton',
                          },
                        },
                      ],
                      directing: [
                        {
                          episode_count: 3,
                          jobs: ['Director'],
                          person: {
                            ids: {
                              imdb: 'nm1047532',
                              slug: 'brian-kirk',
                              tmdb: 93223,
                              trakt: 17511,
                              tvrage: 115091,
                            },
                            name: 'Brian Kirk',
                          },
                        },
                        {
                          episode_count: 3,
                          jobs: ['Director'],
                          person: {
                            ids: {
                              imdb: 'nm0590889',
                              slug: 'daniel-minahan',
                              tmdb: 88743,
                              trakt: 17514,
                              tvrage: 28917,
                            },
                            name: 'Daniel Minahan',
                          },
                        },
                      ],
                      production: [
                        {
                          episode_count: 10,
                          jobs: ['Executive Producer'],
                          person: {
                            ids: {
                              imdb: 'nm1125275',
                              slug: 'david-benioff',
                              tmdb: 9813,
                              trakt: 2631,
                              tvrage: null,
                            },
                            name: 'David Benioff',
                          },
                        },
                        {
                          episode_count: 10,
                          jobs: ['Co-Executive Producer'],
                          person: {
                            ids: {
                              imdb: 'nm0552333',
                              slug: 'george-r-r-martin',
                              tmdb: 237053,
                              trakt: 5020,
                              tvrage: 79951,
                            },
                            name: 'George R. R. Martin',
                          },
                        },
                      ],
                      sound: [
                        {
                          episode_count: 10,
                          jobs: ['Original Music Composer'],
                          person: {
                            ids: {
                              imdb: 'nm1014697',
                              slug: 'ramin-djawadi',
                              tmdb: 10851,
                              trakt: 3698,
                              tvrage: null,
                            },
                            name: 'Ramin Djawadi',
                          },
                        },
                      ],
                      writing: [
                        {
                          episode_count: 10,
                          jobs: ['Novel'],
                          person: {
                            ids: {
                              imdb: 'nm0552333',
                              slug: 'george-r-r-martin',
                              tmdb: 237053,
                              trakt: 5020,
                              tvrage: 79951,
                            },
                            name: 'George R. R. Martin',
                          },
                        },
                      ],
                    },
                    guest_stars: [
                      {
                        characters: ['Rodrik Cassel'],
                        episode_count: 9,
                        person: {
                          ids: {
                            imdb: 'nm0231871',
                            slug: 'ron-donachie',
                            tmdb: 63141,
                            trakt: 17471,
                            tvrage: 13644,
                          },
                          name: 'Ron Donachie',
                        },
                      },
                      {
                        characters: ['Grand Maester Pycelle'],
                        episode_count: 8,
                        person: {
                          ids: {
                            imdb: 'nm0002103',
                            slug: 'julian-glover',
                            tmdb: 740,
                            trakt: 2654,
                            tvrage: 41261,
                          },
                          name: 'Julian Glover',
                        },
                      },
                      {
                        characters: ['Irri'],
                        episode_count: 8,
                        person: {
                          ids: {
                            imdb: 'nm3822505',
                            slug: 'amrita-acharia',
                            tmdb: 1048692,
                            trakt: 17478,
                            tvrage: 340928,
                          },
                          name: 'Amrita Acharia',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
          description: '```\n/shows/game-of-thrones/seasons/1/people?extended=guest_stars\n```',
          headers: {},
        },
      },
      summary: 'Get all people for a season',
      tags: ['Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/seasons/:season/ratings',
    describeRoute({
      description: 'Returns rating (between 0 and 10) and distribution for a season.',
      operationId: 'Get season ratings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    distribution: {
                      '1': 0,
                      '2': 0,
                      '3': 0,
                      '4': 0,
                      '5': 0,
                      '6': 0,
                      '7': 0,
                      '8': 0,
                      '9': 1,
                      '10': 2,
                    },
                    rating: 9,
                    votes: 3,
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get season ratings',
      tags: ['Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/seasons/:season/stats',
    describeRoute({
      description: 'Returns lots of season stats.',
      operationId: 'Get season stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    collected_episodes: 87991,
                    collectors: 12899,
                    comments: 115,
                    lists: 309,
                    plays: 37986,
                    votes: 25655,
                    watchers: 30521,
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get season stats',
      tags: ['Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/seasons/:season/translations/:language',
    describeRoute({
      description:
        'Returns all translations for an season, including language and translated values for title and overview.',
      operationId: 'Get all season translations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      country: 'ko',
                      language: 'ko',
                      overview:
                        "웨스테로스 북부 지방 윈터펠을 다스리는 에다드 스타크. 스타크 가문은 '겨울이 오고 있다'를 가언으로 몇 년, 때론 남은 일생 동안 계속 될지도 모르는 혹독한 겨울을 대비하며 지낸다. 그러던 중 에다드는 현재 왕좌에 있는 바라테온 가문의 로버트 왕의 핸드로서 왕을 보좌하기 위해 수도 킹스랜딩에 오게 된다. 바라테온 가문과 라니스터 가문, 왕좌를 빼앗긴 타르가옌 가문 등 칠왕국 안의 가문들은 욕망과 명예를 향한 열망으로 피 튀기는 암투를 시작하는데...",
                      title: '시즌 1',
                    },
                    {
                      country: 'nl',
                      language: 'nl',
                      overview:
                        'Het eerste seizoen van de epische fantasy tv- drama-serie Game of Thrones ging in première op HBO op 17 april 2011 en eindigde op 19 juni 2011, uitgezonden in de Verenigde Staten . Het bestaat uit 10 afleveringen , elke aflevering duurt ongeveer 55 minuten. Game of Thrones is gebaseerd op de roman A Game of Thrones , de eerste vermelding in Een Lied van IJs en Vuur serie van George RR Martin . Het verhaal speelt zich af in een fictieve wereld , in de eerste plaats op een continent genaamd Westeros . The Noble House Stark , onder leiding van Lord Eddard " Ned " Stark wordt betrokken in regelingen tegen koning Robert Baratheon wanneer de Hand van de Koning Jon Arryn op mysterieuze wijze sterft .',
                      title: 'Seizoen 1',
                    },
                    {
                      country: 'no',
                      language: 'no',
                      overview: 'Sesong 1 av Game of Thrones hadde premiere 17 Mai, 2011.',
                      title: 'Sesong 1',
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
      summary: 'Get all season translations',
      tags: ['Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          language: Type.String(),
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
    '/shows/:id/seasons/:season/watching',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all users watching this season right now.',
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
      tags: ['Seasons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          season: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    '/shows/:id/stats',
    describeRoute({
      description: 'Returns lots of show stats.',
      operationId: 'Get show stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    collected_episodes: 7144637,
                    collectors: 159266,
                    comments: 257,
                    lists: 149488,
                    plays: 18278737,
                    recommended: 54321,
                    votes: 51065,
                    watchers: 355422,
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get show stats',
      tags: ['Shows'],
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
    '/shows/:id/studios',
    describeRoute({
      description: 'Returns all studios for a show.',
      operationId: 'Get show studios',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      country: 'us',
                      ids: { slug: 'abc-studios', tmdb: 19366, trakt: 1 },
                      name: 'ABC Studios',
                    },
                    {
                      country: 'us',
                      ids: { slug: 'deknight-productions', tmdb: 51963, trakt: 2 },
                      name: 'DeKnight Productions',
                    },
                    {
                      country: 'us',
                      ids: { slug: 'goddard-textiles', tmdb: 51964, trakt: 3 },
                      name: 'Goddard Textiles',
                    },
                    {
                      country: 'us',
                      ids: { slug: 'marvel-television', tmdb: 38679, trakt: 4 },
                      name: 'Marvel Television',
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
      summary: 'Get show studios',
      tags: ['Shows'],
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
    '/shows/:id/translations/:language',
    describeRoute({
      description:
        'Returns all translations for a show, including language and translated values for title and overview.',
      operationId: 'Get all show translations',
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
                        "Breaking Bad is an American crime drama television series created and produced by Vince Gilligan. Set and produced in Albuquerque, New Mexico, Breaking Bad is the story of Walter White, a struggling high school chemistry teacher who is diagnosed with inoperable lung cancer at the beginning of the series. He turns to a life of crime, producing and selling methamphetamine, in order to secure his family's financial future before he dies, teaming with his former student, Jesse Pinkman. Heavily serialized, the series is known for positioning its characters in seemingly inextricable corners and has been labeled a contemporary western by its creator.",
                      title: 'Breaking Bad',
                    },
                    { country: 'tr', language: 'tr', overview: '...', title: 'Breaking Bad' },
                    { country: 'sk', language: 'sk', overview: '', title: 'Perníkový tatko' },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all show translations',
      tags: ['Shows'],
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
    '/shows/:id/watching',
    describeRoute({
      description: '#### &#10024; Extended Info\n\nReturns all users watching this show right now.',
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
      tags: ['Shows'],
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
