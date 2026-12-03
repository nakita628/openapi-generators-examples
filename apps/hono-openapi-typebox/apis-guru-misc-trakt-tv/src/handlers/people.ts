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

export const peopleHandler = new Hono()
  .get(
    '/people/updates/id/:start_date',
    describeRoute({
      description:
        '#### &#128196; Pagination\n\nReturns all people Trakt IDs updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated people Trakt IDs',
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
      summary: 'Get recently updated people Trakt IDs',
      tags: ['People'],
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
    '/people/updates/:start_date',
    describeRoute({
      description:
        '#### &#128196; Pagination &#10024; Extended Info\n\nReturns all people updated since the specified UTC date and time. We recommended storing the `X-Start-Date` header you can be efficient using this method moving forward. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page.\n\n**Important!** The `start_date` is only accurate to the hour, for caching purposes. Please drop the minutes and seconds from your timestamp to help optimize our cached data. For example, use `2021-07-17T12:00:00Z` and not `2021-07-17T12:23:34Z`.\n\n**Note:** The `start_date` can only be a maximum of 30 days in the past.',
      operationId: 'Get recently updated people',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      person: {
                        ids: {
                          imdb: 'nm1214435',
                          slug: 'charlie-cox',
                          tmdb: 23458,
                          trakt: 417084,
                          tvrage: 145276,
                        },
                        name: 'Charlie Cox',
                      },
                      updated_at: '2022-11-03T18:58:09.000Z',
                    },
                    {
                      person: {
                        ids: {
                          imdb: 'nm2832695',
                          slug: 'deborah-ann-woll',
                          tmdb: 212154,
                          trakt: 451773,
                          tvrage: null,
                        },
                        name: 'Deborah Ann Woll',
                      },
                      updated_at: '2022-11-03T18:58:09.000Z',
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
      summary: 'Get recently updated people',
      tags: ['People'],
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
    '/people/:id',
    describeRoute({
      description:
        "#### &#10024; Extended Info\n\nReturns a single person's details.\n\n#### Gender\n\nIf available, the `gender` property will be set to `male`, `female`, or `non_binary`.\n\n#### Known For Department\n\nIf available, the `known_for_department` property will be set to `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, or `editing`. Many people have credits across departments, `known_for` allows you to select their default credits more accurately.",
      operationId: 'Get a single person',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    biography:
                      'Bryan Lee Cranston (born March 7, 1956) is an American actor, voice actor, writer and director.He is perhaps best known for his roles as Hal, the father in the Fox situation comedy "Malcolm in the Middle", and as Walter White in the AMC drama series Breaking Bad, for which he has won three consecutive Outstanding Lead Actor in a Drama Series Emmy Awards. Other notable roles include Dr. Tim Whatley on Seinfeld, Doug Heffernan\'s neighbor in The King of Queens, Astronaut Buzz Aldrin in From the Earth to the Moon, and Ted Mosby\'s boss on How I Met Your Mother.  Description above from the Wikipedia article Bryan Cranston, licensed under CC-BY-SA, full list of contributors on Wikipedia.',
                    birthday: '1956-03-07',
                    birthplace: 'San Fernando Valley, California, USA',
                    death: null,
                    gender: 'male',
                    homepage: 'http://www.bryancranston.com/',
                    ids: { imdb: 'nm0186505', slug: 'bryan-cranston', tmdb: 17419, trakt: 1 },
                    known_for_department: 'acting',
                    name: 'Bryan Cranston',
                    social_ids: {
                      facebook: 'thebryancranston',
                      instagram: 'bryancranston',
                      twitter: 'BryanCranston',
                      wikipedia: null,
                    },
                    updated_at: '2022-11-03T17:00:54.000Z',
                  },
                },
              },
            },
          },
          description: '```\n/people/bryan-cranston?extended=full\n```',
          headers: {},
        },
      },
      summary: 'Get a single person',
      tags: ['People'],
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
    '/people/:id/lists/:type/:sort',
    describeRoute({
      description:
        '#### &#128196; Pagination &#128513; Emojis\n\nReturns all lists that contain this person. By default, `personal` lists are returned sorted by the most `popular`.',
      operationId: 'Get lists containing this person',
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
      summary: 'Get lists containing this person',
      tags: ['People'],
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
    '/people/:id/movies',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all movies where this person is in the `cast` or `crew`. Each `cast` object will have a `characters` array and a standard `movie` object.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, and `editing` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `movie` object.',
      operationId: 'Get movie credits',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    cast: [
                      {
                        characters: ['Joe Brody'],
                        movie: {
                          ids: {
                            imdb: 'tt0831387',
                            slug: 'godzilla-2014',
                            tmdb: 124905,
                            trakt: 24,
                          },
                          title: 'Godzilla',
                          year: 2014,
                        },
                      },
                    ],
                    crew: {
                      directing: [
                        {
                          jobs: ['Director'],
                          movie: {
                            ids: {
                              imdb: 'tt0831387',
                              slug: 'godzilla-2014',
                              tmdb: 124905,
                              trakt: 24,
                            },
                            title: 'Godzilla',
                            year: 2014,
                          },
                        },
                      ],
                      producing: [
                        {
                          jobs: ['Producer'],
                          movie: {
                            ids: {
                              imdb: 'tt0831387',
                              slug: 'godzilla-2014',
                              tmdb: 124905,
                              trakt: 24,
                            },
                            title: 'Godzilla',
                            year: 2014,
                          },
                        },
                      ],
                      writing: [
                        {
                          jobs: ['Screenplay'],
                          movie: {
                            ids: {
                              imdb: 'tt0831387',
                              slug: 'godzilla-2014',
                              tmdb: 124905,
                              trakt: 24,
                            },
                            title: 'Godzilla',
                            year: 2014,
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
      summary: 'Get movie credits',
      tags: ['People'],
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
    '/people/:id/shows',
    describeRoute({
      description:
        '#### &#10024; Extended Info\n\nReturns all shows where this person is in the `cast` or `crew`, including the `episode_count` for which they appear. Each `cast` object will have a `characters` array and a standard `show` object. If `series_regular` is `true`, this person is a series regular and not simply a guest star.\n\nThe `crew` object will be broken up by department into `production`, `art`, `crew`, `costume & make-up`, `directing`, `writing`, `sound`, `camera`, `visual effects`, `lighting`, `editing`, and `created  by` (if there are people for those crew positions). Each of those members will have a `jobs` array and a standard `show` object.',
      operationId: 'Get show credits',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    cast: [
                      {
                        characters: ['Walter White'],
                        episode_count: 62,
                        series_regular: true,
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
                      },
                    ],
                    crew: {
                      production: [
                        {
                          jobs: ['Producer'],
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
      summary: 'Get show credits',
      tags: ['People'],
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
