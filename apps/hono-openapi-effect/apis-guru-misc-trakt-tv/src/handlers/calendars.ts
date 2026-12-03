import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const calendarsHandler = new Hono()
  .get(
    '/calendars/all/dvd/:start_date/:days',
    describeRoute({
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a DVD release date during the time period specified.',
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
                          imdb: 'tt2015381',
                          slug: 'guardians-of-the-galaxy-2014',
                          tmdb: 118340,
                          trakt: 28,
                        },
                        title: 'Guardians of the Galaxy',
                        year: 2014,
                      },
                      released: '2014-08-01',
                    },
                    {
                      movie: {
                        ids: { imdb: 'tt2473602', slug: 'get-on-up-2014', tmdb: 239566, trakt: 29 },
                        title: 'Get On Up',
                        year: 2014,
                      },
                      released: '2014-08-01',
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt1291150',
                          slug: 'teenage-mutant-ninja-turtles-2014',
                          tmdb: 98566,
                          trakt: 30,
                        },
                        title: 'Teenage Mutant Ninja Turtles',
                        year: 2014,
                      },
                      released: '2014-08-08',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get DVD releases',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/all/movies/:start_date/:days',
    describeRoute({
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a release date during the time period specified.',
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
                          imdb: 'tt2015381',
                          slug: 'guardians-of-the-galaxy-2014',
                          tmdb: 118340,
                          trakt: 28,
                        },
                        title: 'Guardians of the Galaxy',
                        year: 2014,
                      },
                      released: '2014-08-01',
                    },
                    {
                      movie: {
                        ids: { imdb: 'tt2473602', slug: 'get-on-up-2014', tmdb: 239566, trakt: 29 },
                        title: 'Get On Up',
                        year: 2014,
                      },
                      released: '2014-08-01',
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt1291150',
                          slug: 'teenage-mutant-ninja-turtles-2014',
                          tmdb: 98566,
                          trakt: 30,
                        },
                        title: 'Teenage Mutant Ninja Turtles',
                        year: 2014,
                      },
                      released: '2014-08-08',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get movies',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/all/shows/new/:start_date/:days',
    describeRoute({
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all new show premieres (season 1, episode 1) airing during the time period specified.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      episode: {
                        ids: { imdb: 'tt3203968', tmdb: 983732, trakt: 497, tvdb: null },
                        number: 1,
                        season: 1,
                        title: 'Pilot',
                      },
                      first_aired: '2014-06-30T02:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt2699128',
                          slug: 'the-leftovers',
                          tmdb: 54344,
                          trakt: 7,
                          tvdb: 269689,
                        },
                        title: 'The Leftovers',
                        year: 2014,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get new shows',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/all/shows/premieres/:start_date/:days',
    describeRoute({
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all show premieres (any season, episode 1) airing during the time period specified.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      episode: {
                        ids: { imdb: 'tt3203968', tmdb: 983732, trakt: 497, tvdb: null },
                        number: 1,
                        season: 1,
                        title: 'Pilot',
                      },
                      first_aired: '2014-06-30T02:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt2699128',
                          slug: 'the-leftovers',
                          tmdb: 54344,
                          trakt: 7,
                          tvdb: 269689,
                        },
                        title: 'The Leftovers',
                        year: 2014,
                      },
                    },
                    {
                      episode: {
                        ids: { imdb: '', tmdb: 975949, trakt: 163, tvdb: null },
                        number: 1,
                        season: 5,
                        title: '5x1',
                      },
                      first_aired: '2014-10-13T01:00:00.000Z',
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
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get season premieres',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/all/shows/:start_date/:days',
    describeRoute({
      description:
        '#### &#10024; Extended Info &#127898; Filters\n\nReturns all shows airing during the time period specified.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      episode: {
                        ids: { imdb: 'tt3500614', tmdb: 988123, trakt: 443, tvdb: 4851180 },
                        number: 4,
                        season: 7,
                        title: 'Death is Not the End',
                      },
                      first_aired: '2014-07-14T01:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt0844441',
                          slug: 'true-blood',
                          tmdb: 10545,
                          trakt: 5,
                          tvdb: 82283,
                        },
                        title: 'True Blood',
                        year: 2008,
                      },
                    },
                    {
                      episode: {
                        ids: { imdb: 'tt3631218', tmdb: 988346, trakt: 499, tvdb: 4854797 },
                        number: 3,
                        season: 1,
                        title: 'Two Boats and a Helicopter',
                      },
                      first_aired: '2014-07-14T02:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt2699128',
                          slug: 'the-leftovers',
                          tmdb: 54344,
                          trakt: 7,
                          tvdb: 269689,
                        },
                        title: 'The Leftovers',
                        year: 2014,
                      },
                    },
                    {
                      episode: {
                        ids: { imdb: 'tt3500616', tmdb: 988124, trakt: 444, tvdb: 4851181 },
                        number: 5,
                        season: 7,
                        title: 'Return to Oz',
                      },
                      first_aired: '2014-07-21T01:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt0844441',
                          slug: 'true-blood',
                          tmdb: 10545,
                          trakt: 5,
                          tvdb: 82283,
                        },
                        title: 'True Blood',
                        year: 2008,
                      },
                    },
                    {
                      episode: {
                        ids: { imdb: 'tt3594942', tmdb: 988347, trakt: 500, tvdb: 4854798 },
                        number: 4,
                        season: 1,
                        title: 'B.J. and the A.C.',
                      },
                      first_aired: '2014-07-21T02:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt2699128',
                          slug: 'the-leftovers',
                          tmdb: 54344,
                          trakt: 7,
                          tvdb: 269689,
                        },
                        title: 'The Leftovers',
                        year: 2014,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get shows',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/dvd/:start_date/:days',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a DVD release date during the time period specified.',
      operationId: 'Get DVD releases',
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
                          imdb: 'tt2015381',
                          slug: 'guardians-of-the-galaxy-2014',
                          tmdb: 118340,
                          trakt: 28,
                        },
                        title: 'Guardians of the Galaxy',
                        year: 2014,
                      },
                      released: '2014-08-01',
                    },
                    {
                      movie: {
                        ids: { imdb: 'tt2473602', slug: 'get-on-up-2014', tmdb: 239566, trakt: 29 },
                        title: 'Get On Up',
                        year: 2014,
                      },
                      released: '2014-08-01',
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt1291150',
                          slug: 'teenage-mutant-ninja-turtles-2014',
                          tmdb: 98566,
                          trakt: 30,
                        },
                        title: 'Teenage Mutant Ninja Turtles',
                        year: 2014,
                      },
                      released: '2014-08-08',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get DVD releases',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/movies/:start_date/:days',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a release date during the time period specified.',
      operationId: 'Get movies',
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
                          imdb: 'tt2015381',
                          slug: 'guardians-of-the-galaxy-2014',
                          tmdb: 118340,
                          trakt: 28,
                        },
                        title: 'Guardians of the Galaxy',
                        year: 2014,
                      },
                      released: '2014-08-01',
                    },
                    {
                      movie: {
                        ids: { imdb: 'tt2473602', slug: 'get-on-up-2014', tmdb: 239566, trakt: 29 },
                        title: 'Get On Up',
                        year: 2014,
                      },
                      released: '2014-08-01',
                    },
                    {
                      movie: {
                        ids: {
                          imdb: 'tt1291150',
                          slug: 'teenage-mutant-ninja-turtles-2014',
                          tmdb: 98566,
                          trakt: 30,
                        },
                        title: 'Teenage Mutant Ninja Turtles',
                        year: 2014,
                      },
                      released: '2014-08-08',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get movies',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/shows/new/:start_date/:days',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all new show premieres (season 1, episode 1) airing during the time period specified.',
      operationId: 'Get new shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      episode: {
                        ids: { imdb: 'tt3203968', tmdb: 983732, trakt: 497, tvdb: null },
                        number: 1,
                        season: 1,
                        title: 'Pilot',
                      },
                      first_aired: '2014-06-30T02:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt2699128',
                          slug: 'the-leftovers',
                          tmdb: 54344,
                          trakt: 7,
                          tvdb: 269689,
                        },
                        title: 'The Leftovers',
                        year: 2014,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get new shows',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/shows/premieres/:start_date/:days',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all show premieres (any season, episode 1) airing during the time period specified.',
      operationId: 'Get season premieres',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      episode: {
                        ids: { imdb: 'tt3203968', tmdb: 983732, trakt: 497, tvdb: null },
                        number: 1,
                        season: 1,
                        title: 'Pilot',
                      },
                      first_aired: '2014-06-30T02:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt2699128',
                          slug: 'the-leftovers',
                          tmdb: 54344,
                          trakt: 7,
                          tvdb: 269689,
                        },
                        title: 'The Leftovers',
                        year: 2014,
                      },
                    },
                    {
                      episode: {
                        ids: { imdb: '', tmdb: 975949, trakt: 163, tvdb: null },
                        number: 1,
                        season: 5,
                        title: '5x1',
                      },
                      first_aired: '2014-10-13T01:00:00.000Z',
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
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get season premieres',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/calendars/my/shows/:start_date/:days',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all shows airing during the time period specified.',
      operationId: 'Get shows',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      episode: {
                        ids: { imdb: 'tt3500614', tmdb: 988123, trakt: 443, tvdb: 4851180 },
                        number: 4,
                        season: 7,
                        title: 'Death is Not the End',
                      },
                      first_aired: '2014-07-14T01:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt0844441',
                          slug: 'true-blood',
                          tmdb: 10545,
                          trakt: 5,
                          tvdb: 82283,
                        },
                        title: 'True Blood',
                        year: 2008,
                      },
                    },
                    {
                      episode: {
                        ids: { imdb: 'tt3631218', tmdb: 988346, trakt: 499, tvdb: 4854797 },
                        number: 3,
                        season: 1,
                        title: 'Two Boats and a Helicopter',
                      },
                      first_aired: '2014-07-14T02:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt2699128',
                          slug: 'the-leftovers',
                          tmdb: 54344,
                          trakt: 7,
                          tvdb: 269689,
                        },
                        title: 'The Leftovers',
                        year: 2014,
                      },
                    },
                    {
                      episode: {
                        ids: { imdb: 'tt3500616', tmdb: 988124, trakt: 444, tvdb: 4851181 },
                        number: 5,
                        season: 7,
                        title: 'Return to Oz',
                      },
                      first_aired: '2014-07-21T01:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt0844441',
                          slug: 'true-blood',
                          tmdb: 10545,
                          trakt: 5,
                          tvdb: 82283,
                        },
                        title: 'True Blood',
                        year: 2008,
                      },
                    },
                    {
                      episode: {
                        ids: { imdb: 'tt3594942', tmdb: 988347, trakt: 500, tvdb: 4854798 },
                        number: 4,
                        season: 1,
                        title: 'B.J. and the A.C.',
                      },
                      first_aired: '2014-07-21T02:00:00.000Z',
                      show: {
                        ids: {
                          imdb: 'tt2699128',
                          slug: 'the-leftovers',
                          tmdb: 54344,
                          trakt: 7,
                          tvdb: 269689,
                        },
                        title: 'The Leftovers',
                        year: 2014,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-End-Date': { schema: { type: 'string' } },
            'X-Start-Date': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get shows',
      tags: ['Calendars'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
