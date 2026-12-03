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

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/movies',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info\n\nMovie recommendations for a user. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page. Set `ignore_collected=true` to filter out movies the user has already collected or `ignore_watchlisted=true` to filter out movies the user has already watchlisted.',
      operationId: 'Get movie recommendations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ids: { imdb: 'tt2545118', slug: 'blackfish-2013', tmdb: 158999, trakt: 58 },
                      title: 'Blackfish',
                      year: 2013,
                    },
                    {
                      ids: {
                        imdb: 'tt1566648',
                        slug: 'waiting-for-superman-2010',
                        tmdb: 39440,
                        trakt: 289,
                      },
                      title: 'Waiting for Superman',
                      year: 2010,
                    },
                    {
                      ids: { imdb: 'tt1645089', slug: 'inside-job-2010', tmdb: 44639, trakt: 329 },
                      title: 'Inside Job',
                      year: 2010,
                    },
                    {
                      ids: {
                        imdb: 'tt0332379',
                        slug: 'school-of-rock-2003',
                        tmdb: 1584,
                        trakt: 503,
                      },
                      title: 'School of Rock',
                      year: 2003,
                    },
                    {
                      ids: {
                        imdb: 'tt1189340',
                        slug: 'the-lincoln-lawyer-2011',
                        tmdb: 50348,
                        trakt: 513,
                      },
                      title: 'The Lincoln Lawyer',
                      year: 2011,
                    },
                    {
                      ids: {
                        imdb: 'tt1488555',
                        slug: 'the-change-up-2011',
                        tmdb: 49520,
                        trakt: 822,
                      },
                      title: 'The Change-Up',
                      year: 2011,
                    },
                    {
                      ids: { imdb: 'tt1306980', slug: '50-50-2011', tmdb: 40807, trakt: 907 },
                      title: '50/50',
                      year: 2011,
                    },
                    {
                      ids: { imdb: 'tt1210166', slug: 'moneyball-2011', tmdb: 60308, trakt: 945 },
                      title: 'Moneyball',
                      year: 2011,
                    },
                    {
                      ids: {
                        imdb: 'tt0903660',
                        slug: 'killer-at-large-2008',
                        tmdb: 37312,
                        trakt: 3549,
                      },
                      title: 'Killer at Large',
                      year: 2008,
                    },
                    {
                      ids: {
                        imdb: 'tt0485773',
                        slug: 'green-day-bullet-in-a-bible-2005',
                        tmdb: 26627,
                        trakt: 3770,
                      },
                      title: 'Green Day: Bullet in a Bible',
                      year: 2005,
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
      security: [{ oauth2: [] }],
      summary: 'Get movie recommendations',
      tags: ['Recommendations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ignore_collected: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          ignore_watchlisted: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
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
  .delete(
    '/recommendations/movies/:id',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nHide a movie from getting recommended anymore.',
      operationId: 'Hide a movie recommendation',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Hide a movie recommendation',
      tags: ['Recommendations'],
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
    '/recommendations/shows',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info\n\nTV show recommendations for a user. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page. Set `ignore_collected=true` to filter out shows the user has already collected or `ignore_watchlisted=true` to filter out shows the user has already watchlisted.',
      operationId: 'Get show recommendations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      ids: {
                        imdb: 'tt0429318',
                        slug: 'the-biggest-loser',
                        tmdb: 579,
                        trakt: 9,
                        tvdb: 75166,
                      },
                      title: 'The Biggest Loser',
                      year: 2004,
                    },
                    {
                      ids: {
                        imdb: 'tt1442550',
                        slug: 'shark-tank',
                        tmdb: 30703,
                        trakt: 36,
                        tvdb: 100981,
                      },
                      title: 'Shark Tank',
                      year: 2009,
                    },
                    {
                      ids: {
                        imdb: 'tt0437005',
                        slug: 'hell-s-kitchen',
                        tmdb: 2370,
                        trakt: 40,
                        tvdb: 74897,
                      },
                      title: "Hell's Kitchen",
                      year: 2005,
                    },
                    {
                      ids: {
                        imdb: 'tt1515193',
                        slug: 'the-big-c',
                        tmdb: 32406,
                        trakt: 51,
                        tvdb: 161501,
                      },
                      title: 'The Big C',
                      year: 2010,
                    },
                    {
                      ids: {
                        imdb: 'tt1001482',
                        slug: 'united-states-of-tara',
                        tmdb: 7097,
                        trakt: 69,
                        tvdb: 83463,
                      },
                      title: 'United States of Tara',
                      year: 2009,
                    },
                    {
                      ids: {
                        imdb: 'tt1229413',
                        slug: 'hung',
                        tmdb: 18614,
                        trakt: 168,
                        tvdb: 82091,
                      },
                      title: 'Hung',
                      year: 2009,
                    },
                    {
                      ids: {
                        imdb: 'tt0421030',
                        slug: 'big-love',
                        tmdb: 4392,
                        trakt: 272,
                        tvdb: 74156,
                      },
                      title: 'Big Love',
                      year: 2006,
                    },
                    {
                      ids: {
                        imdb: 'tt2467372',
                        slug: 'brooklyn-nine-nine',
                        tmdb: 48891,
                        trakt: 599,
                        tvdb: 269586,
                      },
                      title: 'Brooklyn Nine-Nine',
                      year: 2013,
                    },
                    {
                      ids: {
                        imdb: 'tt1441135',
                        slug: 'flashforward',
                        tmdb: 19092,
                        trakt: 677,
                        tvdb: 84024,
                      },
                      title: 'FlashForward',
                      year: 2009,
                    },
                    {
                      ids: {
                        imdb: 'tt0201391',
                        slug: 'roswell',
                        tmdb: 4624,
                        trakt: 717,
                        tvdb: 73965,
                      },
                      title: 'Roswell',
                      year: 1999,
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
      security: [{ oauth2: [] }],
      summary: 'Get show recommendations',
      tags: ['Recommendations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ignore_collected: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
          ignore_watchlisted: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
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
  .delete(
    '/recommendations/shows/:id',
    describeRoute({
      description: '#### &#128274; OAuth Required\n\nHide a show from getting recommended anymore.',
      operationId: 'Hide a show recommendation',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Hide a show recommendation',
      tags: ['Recommendations'],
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
