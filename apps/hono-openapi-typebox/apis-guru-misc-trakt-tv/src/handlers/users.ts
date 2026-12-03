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

export const usersHandler = new Hono()
  .get(
    '/users/hidden/:section',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#128196; Pagination &#10024; Extended Info\n\nGet hidden items for a section. This will return an array of standard media objects. You can optionally limit the `type` of results to return.',
      operationId: 'Get hidden items',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      hidden_at: '2015-03-30T23:18:42.000Z',
                      show: {
                        ids: {
                          imdb: 'tt0397442',
                          slug: 'gossip-girl',
                          tmdb: 1395,
                          trakt: 48,
                          tvdb: 80547,
                        },
                        title: 'Gossip Girl',
                        year: 2007,
                      },
                      type: 'show',
                    },
                    {
                      hidden_at: '2015-03-30T23:19:33.000Z',
                      show: {
                        ids: {
                          imdb: 'tt2365946',
                          slug: 'bitten',
                          tmdb: 60556,
                          trakt: 839,
                          tvdb: 269550,
                        },
                        title: 'Bitten',
                        year: 2014,
                      },
                      type: 'show',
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
      security: [{ oauth2: [] }],
      summary: 'Get hidden items',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          section: Type.Union([
            Type.Literal('calendar'),
            Type.Literal('progress_watched'),
            Type.Literal('progress_watched_reset'),
            Type.Literal('progress_collected'),
            Type.Literal('recommendations'),
            Type.Literal('comments'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([
              Type.Literal('movie'),
              Type.Literal('show'),
              Type.Literal('season'),
              Type.Literal('user'),
            ]),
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
  .post(
    '/users/hidden/:section',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nHide items for a specific section. Here's what type of items can hidden for each section.\n\n#### Hideable Media Objects\n\n| Section | Objects |\n|---|---|---|\n| `calendar` | `movie`, `show` |\n| `progress_watched` | `show`, `season` |\n| `progress_collected` | `show`, `season` |\n| `recommendations` | `movie`, `show` |\n| `comments` | `user` |\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `users` | array | Array of `user` objects. |",
      operationId: 'Add hidden items',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    added: { movies: 1, seasons: 2, shows: 2, users: 0 },
                    not_found: {
                      movies: [{ ids: { imdb: 'tt0000111' } }],
                      seasons: [],
                      shows: [],
                      users: [],
                    },
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Add hidden items',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          section: Type.Union([
            Type.Literal('calendar'),
            Type.Literal('progress_watched'),
            Type.Literal('progress_collected'),
            Type.Literal('recommendations'),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            movies: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                  title: Type.Optional(Type.String()),
                  year: Type.Optional(Type.Number()),
                }),
              ),
            ),
            seasons: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Optional(Type.Object({ trakt: Type.Optional(Type.Number()) })),
                }),
              ),
            ),
            shows: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                  seasons: Type.Optional(
                    Type.Array(Type.Object({ number: Type.Optional(Type.Number()) })),
                  ),
                  title: Type.String(),
                  year: Type.Number(),
                }),
              ),
            ),
          },
          {
            examples: [
              {
                movies: [
                  {
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                seasons: [{ ids: { trakt: 1337 } }],
                shows: [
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
                      imdb: 'tt1520211',
                      slug: 'the-walking-dead',
                      tmdb: 1402,
                      trakt: 2,
                      tvdb: 153021,
                    },
                    seasons: [{ number: 3 }],
                    title: 'The Walking Dead',
                    year: 2010,
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/hidden/:section/remove',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nUnhide items for a specific section. Here's what type of items can unhidden for each section.\n\n#### Unhideable Media Objects\n\n| Section | Objects |\n|---|---|---|\n| `calendar` | `movie`, `show` |\n| `progress_watched` | `show`, `season` |\n| `progress_collected` | `show`, `season` |\n| `recommendations` | `movie`, `show` |\n| `comments` | `user` |\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `users` | array | Array of `user` objects. |",
      operationId: 'Remove hidden items',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    deleted: { movies: 1, seasons: 2, shows: 2, users: 0 },
                    not_found: {
                      movies: [{ ids: { imdb: 'tt0000111' } }],
                      seasons: [],
                      shows: [],
                      users: [],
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
      security: [{ oauth2: [] }],
      summary: 'Remove hidden items',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          section: Type.Union([
            Type.Literal('calendar'),
            Type.Literal('progress_watched'),
            Type.Literal('progress_collected'),
            Type.Literal('recommendations'),
            Type.Literal('comments'),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            movies: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                  title: Type.Optional(Type.String()),
                  year: Type.Optional(Type.Number()),
                }),
              ),
            ),
            seasons: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Optional(Type.Object({ trakt: Type.Optional(Type.Number()) })),
                }),
              ),
            ),
            shows: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                  seasons: Type.Optional(
                    Type.Array(Type.Object({ number: Type.Optional(Type.Number()) })),
                  ),
                  title: Type.String(),
                  year: Type.Number(),
                }),
              ),
            ),
          },
          {
            examples: [
              {
                movies: [
                  {
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                seasons: [{ ids: { trakt: 1337 } }],
                shows: [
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
                      imdb: 'tt1520211',
                      slug: 'the-walking-dead',
                      tmdb: 1402,
                      trakt: 2,
                      tvdb: 153021,
                    },
                    seasons: [{ number: 3 }],
                    title: 'The Walking Dead',
                    year: 2010,
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/requests',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#10024; Extended Info\n\nList a user's pending follow requests so they can either approve or deny them.",
      operationId: 'Get follow requests',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 3,
                      requested_at: '2014-09-22T04:23:48.000Z',
                      user: {
                        ids: { slug: 'sean' },
                        name: 'Sean Rudford',
                        private: false,
                        username: 'sean',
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
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get follow requests',
      tags: ['Users'],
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
    '/users/requests/following',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#10024; Extended Info\n\nList a user's pending following requests that they're waiting for the other user's to approve.",
      operationId: 'Get pending following requests',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 3,
                      requested_at: '2014-09-22T04:23:48.000Z',
                      user: {
                        ids: { slug: 'sean' },
                        name: 'Sean Rudford',
                        private: false,
                        username: 'sean',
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
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get pending following requests',
      tags: ['Users'],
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
  .post(
    '/users/requests/:id',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nApprove a follower using the `id` of the request. If the `id` is not found, was already approved, or was already denied, a `404` error will be returned.',
      operationId: 'Approve follow request',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    followed_at: '2014-09-22T05:38:54.083Z',
                    user: {
                      ids: { slug: 'sean' },
                      name: 'Sean Rudford',
                      private: false,
                      username: 'sean',
                      vip: true,
                      vip_ep: false,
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
      security: [{ oauth2: [] }],
      summary: 'Approve follow request',
      tags: ['Users'],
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
    '/users/requests/:id',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nDeny a follower using the `id` of the request. If the `id` is not found, was already approved, or was already denied, a `404` error will be returned.',
      operationId: 'Deny follow request',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Deny follow request',
      tags: ['Users'],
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
    '/users/saved_filters/:section',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#128196; Pagination 🔥 VIP Only\n\nGet all saved filters a user has created. The `path` and `query` can be used to construct an API path to retrieve the saved data. Think of this like a dynamically updated list.',
      operationId: 'Get saved filters',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 101,
                      name: 'Movies: IMDB + TMDB ratings',
                      path: '/movies/recommended/weekly',
                      query: 'imdb_ratings=6.9-10.0&tmdb_ratings=4.2-10.0',
                      rank: 1,
                      section: 'movies',
                      updated_at: '2022-06-15T11:15:06.000Z',
                    },
                    {
                      id: 102,
                      name: 'Shows: US + Disney+',
                      path: '/shows/popular',
                      query: 'watchnow=disney_plus&countries=us',
                      rank: 2,
                      section: 'shows',
                      updated_at: '2022-06-15T12:15:06.000Z',
                    },
                    {
                      id: 103,
                      name: 'On Netflix',
                      path: '/calendars/my/shows',
                      query: 'networks=Netflix',
                      rank: 3,
                      section: 'calendars',
                      updated_at: '2022-06-15T13:15:06.000Z',
                    },
                    {
                      id: 104,
                      name: 'Action & Adventure',
                      path: '/search/movie,show',
                      query: 'genres=+action,+adventure',
                      rank: 4,
                      section: 'search',
                      updated_at: '2022-06-15T14:15:06.000Z',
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
      security: [{ oauth2: [] }],
      summary: 'Get saved filters',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          section: Type.Union([
            Type.Literal('movies'),
            Type.Literal('shows'),
            Type.Literal('calendars'),
            Type.Literal('search'),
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
    '/users/settings',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nGet the user's settings so you can align your app's experience with what they're used to on the trakt website. A globally unique `uuid` is also returned, which can be used to identify the user locally in your app if needed. However, the `uuid` can't be used to retrieve data from the Trakt API.",
      operationId: 'Retrieve settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    account: {
                      cover_image:
                        'https://walter.trakt.tv/images/movies/000/001/545/fanarts/original/0abb604492.jpg',
                      date_format: 'mdy',
                      time_24hr: false,
                      timezone: 'America/Los_Angeles',
                    },
                    connections: {
                      apple: false,
                      dropbox: false,
                      facebook: false,
                      google: true,
                      medium: false,
                      microsoft: false,
                      slack: false,
                      tumblr: false,
                      twitter: true,
                    },
                    limits: {
                      list: { count: 5, item_count: 250 },
                      recommendations: { item_count: 50 },
                      watchlist: { item_count: 250 },
                    },
                    sharing_text: {
                      rated: '[item] [stars]',
                      watched: 'I just watched [item]',
                      watching: "I'm watching [item]",
                    },
                    user: {
                      about: 'Co-founder of trakt.',
                      age: 32,
                      gender: 'male',
                      ids: { slug: 'justin', uuid: 'b6589fc6ab0dc82cf12099d1c2d40ab994e8410c' },
                      images: {
                        avatar: {
                          full: 'https://secure.gravatar.com/avatar/30c2f0dfbc39e48656f40498aa871e33?r=pg&s=256',
                        },
                      },
                      joined_at: '2010-09-25T17:49:25.000Z',
                      location: 'San Diego, CA',
                      name: 'Justin Nemeth',
                      private: false,
                      username: 'justin',
                      vip: true,
                      vip_ep: false,
                      vip_og: true,
                      vip_years: 5,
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
      security: [{ oauth2: [] }],
      summary: 'Retrieve settings',
      tags: ['Users'],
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
    '/users/:id',
    describeRoute({
      description:
        "#### &#128275; OAuth Optional &#10024; Extended Info\n\nGet a user's profile information. If the user is private, info will only be returned if you send OAuth and are either that user or an approved follower. Adding `?extended=vip` will return some additional VIP related fields so you can display the user's Trakt VIP status and year count.",
      operationId: 'Get user profile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ids: { slug: 'sean' },
                    name: 'Sean Rudford',
                    private: false,
                    username: 'sean',
                    vip: true,
                    vip_cover_image:
                      'https://walter.trakt.tv/images/movies/000/000/343/fanarts/full/5aab754f58.jpg',
                    vip_ep: true,
                    vip_og: true,
                    vip_years: 5,
                  },
                },
              },
            },
          },
          description: '```\n/users/sean?extended=vip\n```',
          headers: {},
        },
      },
      summary: 'Get user profile',
      tags: ['Users'],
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
    '/users/:id/collection/:type',
    describeRoute({
      description:
        "#### &#128275; OAuth Optional &#10024; Extended Info\n\nGet all collected items in a user's collection. A collected item indicates availability to watch digitally or on physical media.\n\nEach `movie` object contains `collected_at` and `updated_at` timestamps. Since users can set custom dates when they collected movies, it is possible for `collected_at` to be in the past. We also include `updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movie if you see a newer timestamp.\n\nEach `show` object contains `last_collected_at` and `last_updated_at` timestamps. Since users can set custom dates when they collected episodes, it is possible for `last_collected_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the show if you see a newer timestamp.\n\nIf you add `?extended=metadata` to the URL, it will return the additional `media_type`, `resolution`, `hdr`, `audio`, `audio_channels` and '3d' metadata. It will use `null` if the metadata isn't set for an item.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      last_collected_at: '2014-09-01T09:10:11.000Z',
                      last_updated_at: '2014-09-01T09:10:11.000Z',
                      seasons: [
                        {
                          episodes: [
                            {
                              collected_at: '2014-09-01T09:10:11.000Z',
                              metadata: {
                                '3d': false,
                                audio: 'aac',
                                audio_channels: '5.1',
                                hdr: 'hdr10',
                                media_type: 'digital',
                                resolution: 'hd_720p',
                              },
                              number: 1,
                            },
                            {
                              collected_at: '2014-09-01T09:10:11.000Z',
                              metadata: {
                                '3d': false,
                                audio: 'aac',
                                audio_channels: '5.1',
                                hdr: 'hdr10',
                                media_type: 'digital',
                                resolution: 'hd_720p',
                              },
                              number: 2,
                            },
                          ],
                          number: 1,
                        },
                        {
                          episodes: [
                            {
                              collected_at: '2014-09-01T09:10:11.000Z',
                              metadata: {
                                '3d': false,
                                audio: 'aac',
                                audio_channels: '5.1',
                                hdr: 'hdr10_plus',
                                media_type: 'digital',
                                resolution: 'hd_720p',
                              },
                              number: 1,
                            },
                            {
                              collected_at: '2014-09-01T09:10:11.000Z',
                              metadata: {
                                '3d': false,
                                audio: 'aac',
                                audio_channels: '5.1',
                                hdr: 'hdr10_plus',
                                media_type: 'digital',
                                resolution: 'hd_720p',
                              },
                              number: 2,
                            },
                          ],
                          number: 2,
                        },
                      ],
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
                    {
                      last_collected_at: '2014-09-01T09:10:11.000Z',
                      last_updated_at: '2014-09-01T09:10:11.000Z',
                      seasons: [
                        {
                          episodes: [
                            {
                              collected_at: '2014-09-01T09:10:11.000Z',
                              metadata: {
                                '3d': false,
                                audio: 'aac',
                                audio_channels: '5.1',
                                hdr: 'hdr10',
                                media_type: 'digital',
                                resolution: 'hd_720p',
                              },
                              number: 1,
                            },
                            {
                              collected_at: '2014-09-01T09:10:11.000Z',
                              metadata: {
                                '3d': false,
                                audio: 'aac',
                                audio_channels: '5.1',
                                hdr: 'hdr10',
                                media_type: 'digital',
                                resolution: 'hd_720p',
                              },
                              number: 2,
                            },
                          ],
                          number: 1,
                        },
                        {
                          episodes: [
                            {
                              collected_at: '2014-09-01T09:10:11.000Z',
                              metadata: {
                                '3d': false,
                                audio: 'aac',
                                audio_channels: '5.1',
                                hdr: 'hdr10',
                                media_type: 'digital',
                                resolution: 'hd_720p',
                              },
                              number: 1,
                            },
                            {
                              collected_at: '2014-09-01T09:10:11.000Z',
                              metadata: {
                                '3d': false,
                                audio: 'aac',
                                audio_channels: '5.1',
                                hdr: 'hdr10',
                                media_type: 'digital',
                                resolution: 'hd_720p',
                              },
                              number: 2,
                            },
                          ],
                          number: 2,
                        },
                      ],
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
          description: '```\n/users/sean/collection/shows?extended=metadata\n```',
          headers: {},
        },
      },
      summary: 'Get collection',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]),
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
    '/users/:id/comments/:comment_type/:type',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional &#128196; Pagination &#10024; Extended Info\n\nReturns the most recently written comments for the user. You can optionally filter by the `comment_type` and media `type` to limit what gets returned.\n\nBy default, only top level comments are returned. Set `?include_replies=true` to return replies in addition to top level comments. Set `?include_replies=only` to return only replies and no top level comments.',
      operationId: 'Get comments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: {
                        comment: 'Great kickoff to a new Batman trilogy!',
                        created_at: '2015-04-25T00:14:57.000Z',
                        id: 267,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-25T00:14:57.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 10 },
                      },
                      movie: {
                        ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                        title: 'Batman Begins',
                        year: 2005,
                      },
                      type: 'movie',
                    },
                    {
                      comment: {
                        comment: 'Skyler, I AM THE DANGER.',
                        created_at: '2015-02-18T06:02:30.000Z',
                        id: 199,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-02-18T06:02:30.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 10 },
                      },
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
                      type: 'show',
                    },
                    {
                      comment: {
                        comment: 'Kicking off season 1 for a new Batman show.',
                        created_at: '2015-04-21T06:53:25.000Z',
                        id: 220,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-21T06:53:25.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 8 },
                      },
                      season: { ids: { tmdb: 60394, trakt: 3958, tvdb: 274431 }, number: 1 },
                      show: {
                        ids: {
                          imdb: 'tt3749900',
                          slug: 'gotham',
                          tmdb: 60708,
                          trakt: 869,
                          tvdb: 274431,
                        },
                        title: 'Gotham',
                        year: 2014,
                      },
                      type: 'season',
                    },
                    {
                      comment: {
                        comment: 'Is this the OC?',
                        created_at: '2015-04-21T15:42:31.000Z',
                        id: 229,
                        likes: 0,
                        parent_id: 0,
                        replies: 1,
                        review: false,
                        spoiler: false,
                        updated_at: '2015-04-21T15:42:31.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: 7 },
                      },
                      episode: {
                        ids: { imdb: 'tt3216414', tmdb: 975968, trakt: 63958, tvdb: 4768720 },
                        number: 1,
                        season: 1,
                        title: 'Jim Gordon',
                      },
                      show: {
                        ids: {
                          imdb: 'tt3749900',
                          slug: 'gotham',
                          tmdb: 60708,
                          trakt: 869,
                          tvdb: 274431,
                        },
                        title: 'Gotham',
                        year: 2014,
                      },
                      type: 'episode',
                    },
                    {
                      comment: {
                        comment: 'May the 4th be with you!',
                        created_at: '2014-12-08T17:34:51.000Z',
                        id: 268,
                        likes: 0,
                        parent_id: 0,
                        replies: 0,
                        review: false,
                        spoiler: false,
                        updated_at: '2014-12-08T17:34:51.000Z',
                        user: {
                          ids: { slug: 'justin' },
                          name: 'Justin N.',
                          private: false,
                          username: 'justin',
                          vip: true,
                          vip_ep: false,
                        },
                        user_stats: { completed_count: 1, play_count: 1, rating: null },
                      },
                      list: {
                        allow_comments: true,
                        comment_count: 0,
                        description: 'The complete Star Wars saga!',
                        display_numbers: false,
                        ids: { slug: 'star-wars', trakt: 51 },
                        item_count: 8,
                        likes: 0,
                        name: 'Star Wars',
                        privacy: 'public',
                        updated_at: '2015-04-22T22:01:39.000Z',
                      },
                      type: 'list',
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/users/sean/comments\n```',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get comments',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          comment_type: Type.Union([
            Type.Literal('all'),
            Type.Literal('reviews'),
            Type.Literal('shouts'),
          ]),
          type: Type.Union([
            Type.Literal('all'),
            Type.Literal('movies'),
            Type.Literal('shows'),
            Type.Literal('seasons'),
            Type.Literal('episodes'),
            Type.Literal('lists'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_replies: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false'), Type.Literal('only')]),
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
  .post(
    '/users/:id/follow',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nIf the user has a private profile, the follow request will require approval (`approved_at` will be null). If a user is public, they will be followed immediately (`approved_at` will have a date).\n\n**Note:** If this user is already being followed, a `409` HTTP status code will returned.',
      operationId: 'Follow this user',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    approved_at: '2014-11-15T09:41:34.704Z',
                    user: {
                      ids: { slug: 'sean' },
                      name: 'Sean Rudford',
                      private: false,
                      username: 'sean',
                      vip: true,
                      vip_ep: false,
                    },
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Follow this user',
      tags: ['Users'],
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
    '/users/:id/follow',
    describeRoute({
      description: '#### &#128274; OAuth Required\n\nUnfollow someone you already follow.',
      operationId: 'Unfollow this user',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Unfollow this user',
      tags: ['Users'],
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
    '/users/:id/followers',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all followers including when the relationship began.',
      operationId: 'Get followers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      followed_at: '2014-09-01T09:10:11.000Z',
                      user: {
                        ids: { slug: 'sean' },
                        name: 'Sean Rudford',
                        private: false,
                        username: 'sean',
                        vip: true,
                        vip_ep: false,
                      },
                    },
                    {
                      followed_at: '2014-09-01T09:10:11.000Z',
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
          headers: {},
        },
      },
      summary: 'Get followers',
      tags: ['Users'],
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
    '/users/:id/following',
    describeRoute({
      description:
        "#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all user's they follow including when the relationship began.",
      operationId: 'Get following',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      followed_at: '2014-09-01T09:10:11.000Z',
                      user: {
                        ids: { slug: 'sean' },
                        name: 'Sean Rudford',
                        private: false,
                        username: 'sean',
                        vip: true,
                        vip_ep: false,
                      },
                    },
                    {
                      followed_at: '2014-09-01T09:10:11.000Z',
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
          headers: {},
        },
      },
      summary: 'Get following',
      tags: ['Users'],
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
    '/users/:id/friends',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all friends for a user including when the relationship began. Friendship is a 2 way relationship where each user follows the other.',
      operationId: 'Get friends',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      friends_at: '2014-09-01T09:10:11.000Z',
                      user: {
                        ids: { slug: 'sean' },
                        name: 'Sean Rudford',
                        private: false,
                        username: 'sean',
                        vip: true,
                        vip_ep: false,
                      },
                    },
                    {
                      friends_at: '2014-09-01T09:10:11.000Z',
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
          headers: {},
        },
      },
      summary: 'Get friends',
      tags: ['Users'],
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
    '/users/:id/history/:type/:item_id',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional &#128196; Pagination &#10024; Extended Info\n\nReturns movies and episodes that a user has watched, sorted by most recent. You can optionally limit the `type` to `movies` or `episodes`. The `id` _(64-bit integer)_ in each history item uniquely identifies the event and can be used to remove individual events by using the [**/sync/history/remove**](#reference/sync/remove-from-history/get-watched-history) method. The `action` will be set to `scrobble`, `checkin`, or `watch`.\n\nSpecify a `type` and trakt `item_id` to limit the history for just that item. If the `item_id` is valid, but there is no history, an empty array will be returned.\n\n| Example URL | Returns watches for... |\n|---|---|\n| `/history/movies/12601` | TRON: Legacy |\n| `/history/shows/1388` | All episodes of Breaking Bad |\n| `/history/seasons/3950` | All episodes of Breaking Bad: Season 1 |\n| `/history/episodes/73482` | Only episode 1 for Breaking Bad: Season 1 |',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      action: 'scrobble',
                      episode: {
                        ids: { imdb: null, tmdb: 397629, trakt: 251, tvdb: 797571 },
                        number: 1,
                        season: 2,
                        title: 'Pawnee Zoo',
                      },
                      id: 1982346,
                      show: {
                        ids: {
                          imdb: 'tt1266020',
                          slug: 'parks-and-recreation',
                          tmdb: 8592,
                          trakt: 4,
                          tvdb: 84912,
                        },
                        title: 'Parks and Recreation',
                        year: 2009,
                      },
                      type: 'episode',
                      watched_at: '2014-03-31T09:28:53.000Z',
                    },
                    {
                      action: 'checkin',
                      episode: {
                        ids: { imdb: null, tmdb: 397627, trakt: 252, tvdb: 1088031 },
                        number: 2,
                        season: 2,
                        title: 'The Stakeout',
                      },
                      id: 1982347,
                      show: {
                        ids: {
                          imdb: 'tt1266020',
                          slug: 'parks-and-recreation',
                          tmdb: 8592,
                          trakt: 4,
                          tvdb: 84912,
                        },
                        title: 'Parks and Recreation',
                        year: 2009,
                      },
                      type: 'episode',
                      watched_at: '2014-03-31T09:28:53.000Z',
                    },
                    {
                      action: 'watch',
                      episode: {
                        ids: { imdb: null, tmdb: 397642, trakt: 253, tvdb: 1088041 },
                        number: 3,
                        season: 2,
                        title: 'Beauty Pageant',
                      },
                      id: 1982348,
                      show: {
                        ids: {
                          imdb: 'tt1266020',
                          slug: 'parks-and-recreation',
                          tmdb: 8592,
                          trakt: 4,
                          tvdb: 84912,
                        },
                        title: 'Parks and Recreation',
                        year: 2009,
                      },
                      type: 'episode',
                      watched_at: '2014-03-31T09:28:53.000Z',
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/users/sean/history/episodes\n```',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get watched history',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([
            Type.Literal('movies'),
            Type.Literal('shows'),
            Type.Literal('seasons'),
            Type.Literal('episodes'),
          ]),
          item_id: Codec(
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
      toStandardSchemaV1(
        Type.Object({
          start_at: Type.Optional(Type.String()),
          end_at: Type.Optional(Type.String()),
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
    '/users/:id/likes/:type',
    describeRoute({
      description:
        '#### &#128274; OAuth Optional &#128196; Pagination\n\nGet items a user likes. This will return an array of standard media objects. You can optionally limit the `type` of results to return.\n\n#### Comment Media Objects\n\nIf you add `?extended=comments` to the URL, it will return media objects for each comment like.\n\n**Note:** This returns a lot of data, so please only use this extended parameter if you actually need it!',
      operationId: 'Get likes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      liked_at: '2015-03-31T23:18:42.000Z',
                      list: {
                        allow_comments: false,
                        comment_count: 0,
                        description:
                          'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
                        display_numbers: true,
                        ids: { slug: 'star-wars-in-machete-order', trakt: 55 },
                        item_count: 5,
                        likes: 0,
                        name: 'Star Wars in NEW machete order',
                        privacy: 'private',
                        updated_at: '2014-10-11T17:00:54.000Z',
                        user: {
                          ids: { slug: 'sean' },
                          name: 'Sean Rudford',
                          private: false,
                          username: 'sean',
                          vip: true,
                          vip_ep: false,
                        },
                      },
                      type: 'list',
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/users/sean/likes/lists\n```',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get likes',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([Type.Literal('comments'), Type.Literal('lists')]),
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
    '/users/:id/lists',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional &#128513; Emojis\n\nReturns all personal lists for a user. Use the [**/users/:id/lists/:list_id/items**](#reference/users/list-items) method to get the actual items a specific list contains.',
      operationId: "Get a user's personal lists",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      allow_comments: true,
                      comment_count: 0,
                      created_at: '2014-10-11T17:00:54.000Z',
                      description:
                        'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
                      display_numbers: true,
                      ids: { slug: 'star-wars-in-machete-order', trakt: 55 },
                      item_count: 5,
                      likes: 0,
                      name: 'Star Wars in machete order',
                      privacy: 'public',
                      sort_by: 'rank',
                      sort_how: 'asc',
                      type: 'personal',
                      updated_at: '2014-10-11T17:00:54.000Z',
                    },
                    {
                      allow_comments: true,
                      comment_count: 0,
                      created_at: '2014-10-11T17:00:54.000Z',
                      description: 'These suck, but in a good way!',
                      display_numbers: false,
                      ids: { slug: 'vampires-ftw', trakt: 52 },
                      item_count: 5,
                      likes: 0,
                      name: 'Vampires FTW',
                      privacy: 'public',
                      sort_by: 'rank',
                      sort_how: 'asc',
                      type: 'personal',
                      updated_at: '2014-10-11T17:00:54.000Z',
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
      summary: "Get a user's personal lists",
      tags: ['Users'],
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
  .post(
    '/users/:id/lists',
    describeRoute({
      description:
        '#### &#128274; OAuth Required 🔥 VIP Enhanced\n\nCreate a new personal list. The `name` is the only required field, but the other info is recommended to ask for.\n\n#### Limits\n\nIf the user\'s list limit is exceeded, a `420` HTTP error code is returned. Use the [**/users/settings**](/reference/users/settings) method to get all limits for a user account. In most cases, upgrading to [**Trakt VIP**](https://trakt.tv/vip) will increase the limits.\n\n#### JSON POST Data\n\n| Key | Type | Default | Value |\n|---|---|---|---|\n| `name` <span style="color:red;">*</a> | string |  | Name of the list. |\n| `description` | string |  | Description for this list. |\n| `privacy` | string | `private` | `private`, `friends`, `public` |\n| `display_numbers` | boolean | `false` | Should each item be numbered? |\n| `allow_comments` | boolean | `true` | Are comments allowed? |\n| `sort_by` | string | `rank` | `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, `collected` |\n| `sort_how` | string | `asc` | `asc`, `desc` |',
      operationId: 'Create personal list',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allow_comments: true,
                    comment_count: 0,
                    created_at: '2014-10-11T17:00:54.000Z',
                    description:
                      'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
                    display_numbers: true,
                    ids: { slug: 'star-wars-in-machete-order', trakt: 55 },
                    item_count: 0,
                    likes: 0,
                    name: 'Star Wars in machete order',
                    privacy: 'public',
                    sort_by: 'rank',
                    sort_how: 'asc',
                    type: 'personal',
                    updated_at: '2014-10-11T17:00:54.000Z',
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
        '420': {
          description: '',
          headers: {
            'X-Account-Limit': { schema: { type: 'string' } },
            'X-Upgrade-URL': { schema: { type: 'string' } },
            'X-VIP-User': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Create personal list',
      tags: ['Users'],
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            allow_comments: Type.Optional(Type.Boolean()),
            description: Type.Optional(Type.String()),
            display_numbers: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String()),
            privacy: Type.Optional(Type.String()),
            sort_by: Type.Optional(Type.String()),
            sort_how: Type.Optional(Type.String()),
          },
          {
            examples: [
              {
                allow_comments: true,
                description:
                  'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
                display_numbers: true,
                name: 'Star Wars in machete order',
                privacy: 'public',
                sort_by: 'rank',
                sort_how: 'asc',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/collaborations',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional\n\nReturns all lists a user can collaborate on. This gives full access to add, remove, and re-order list items. It essentially works just like a list owned by the user, just make sure to use the correct list owner `user` when building the API URLs.',
      operationId: 'Get all lists a user can collaborate on',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      allow_comments: true,
                      comment_count: 0,
                      created_at: '2022-02-16T21:48:18.000Z',
                      description:
                        "Hey everyone, add your favorite movies we've all enjoyed together over the years!",
                      display_numbers: false,
                      ids: { slug: 'our-favorite-movies', trakt: 2612438 },
                      item_count: 6,
                      likes: 1,
                      name: 'Our Favorite Movies',
                      privacy: 'private',
                      sort_by: 'rank',
                      sort_how: 'asc',
                      type: 'personal',
                      updated_at: '2022-06-10T21:55:05.000Z',
                      user: {
                        ids: { slug: 'sean', trakt: 2 },
                        name: 'Sean',
                        private: false,
                        username: 'sean',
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
          headers: {},
        },
      },
      summary: 'Get all lists a user can collaborate on',
      tags: ['Users'],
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
  .post(
    '/users/:id/lists/reorder',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nReorder all lists by sending the updated `rank` of list ids. Use the [**/users/:id/lists**](#reference/users/lists) method to get all list ids.',
      operationId: "Reorder a user's lists",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { skipped_ids: [2], updated: 6 } } },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: "Reorder a user's lists",
      tags: ['Users'],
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { rank: Type.Optional(Type.Array(Type.Number())) },
          { examples: [{ rank: [823, 224, 88768, 356456, 245, 2, 890] }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional &#128513; Emojis\n\nReturns a single personal list. Use the [**/users/:id/lists/:list_id/items**](#reference/users/list-items) method to get the actual items this list contains.',
      operationId: 'Get personal list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allow_comments: true,
                    comment_count: 0,
                    created_at: '2014-10-11T17:00:54.000Z',
                    description:
                      'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
                    display_numbers: true,
                    ids: { slug: 'star-wars-in-machete-order', trakt: 55 },
                    item_count: 5,
                    likes: 0,
                    name: 'Star Wars in machete order',
                    privacy: 'public',
                    sort_by: 'rank',
                    sort_how: 'asc',
                    type: 'personal',
                    updated_at: '2014-10-11T17:00:54.000Z',
                    user: {
                      ids: { slug: 'sean' },
                      name: 'Sean Rudford',
                      private: false,
                      username: 'sean',
                      vip: true,
                      vip_ep: false,
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Sort-By': { schema: { type: 'string' } },
            'X-Sort-How': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get personal list',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), list_id: Type.String() })),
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
  .put(
    '/users/:id/lists/:list_id',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nUpdate a personal list by sending 1 or more parameters. If you update the list name, the original slug will still be retained so existing references to this list won't break.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|---|\n| `name` | string | Name of the list. |\n| `description` | string | Description for this list. |\n| `privacy` | string | `private`, `friends`, `public` |\n| `display_numbers` | boolean | Should each item be numbered? |\n| `allow_comments` | boolean | Are comments allowed? |\n| `sort_by` | string | `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, `collected` |\n| `sort_how` | string | `asc`, `desc` |",
      operationId: 'Update personal list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allow_comments: false,
                    comment_count: 0,
                    created_at: '2014-10-11T17:00:54.000Z',
                    description:
                      'Next time you want to introduce someone to Star Wars for the first time, watch the films with them in this order: IV, V, II, III, VI.',
                    display_numbers: true,
                    ids: { slug: 'star-wars-in-machete-order', trakt: 55 },
                    item_count: 5,
                    likes: 0,
                    name: 'Star Wars in NEW machete order',
                    privacy: 'private',
                    sort_by: 'rank',
                    sort_how: 'asc',
                    type: 'personal',
                    updated_at: '2014-10-11T17:00:54.000Z',
                    user: {
                      ids: { slug: 'sean' },
                      name: 'Sean Rudford',
                      private: false,
                      username: 'sean',
                      vip: true,
                      vip_ep: false,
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
      security: [{ oauth2: [] }],
      summary: 'Update personal list',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), list_id: Type.String() })),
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
      toStandardSchemaV1(
        Type.Object(
          {
            display_numbers: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String()),
            privacy: Type.Optional(Type.String()),
            sort_by: Type.Optional(Type.String()),
            sort_how: Type.Optional(Type.String()),
          },
          {
            examples: [
              {
                display_numbers: false,
                name: 'Star Wars in NEW machete order',
                privacy: 'private',
                sort_by: 'rank',
                sort_how: 'asc',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/lists/:list_id',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nRemove a personal list and all items it contains.',
      operationId: "Delete a user's personal list",
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: "Delete a user's personal list",
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), list_id: Type.String() })),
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
    '/users/:id/lists/:list_id/comments/:sort',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional &#128196; Pagination &#128513; Emojis\n\nReturns all top level comments for a list. By default, the `newest` comments are returned first. Other sorting options include `oldest`, most `likes`, and most `replies`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      comment: "Can't wait to watch everything on this epic list!",
                      created_at: '2011-03-25T22:35:17.000Z',
                      id: 8,
                      likes: 0,
                      parent_id: 0,
                      replies: 0,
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
                      user_stats: { completed_count: 1, play_count: 1, rating: null },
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
      summary: 'Get all list comments',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          list_id: Type.String(),
          sort: Type.Union([
            Type.Literal('newest'),
            Type.Literal('oldest'),
            Type.Literal('likes'),
            Type.Literal('replies'),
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
  .post(
    '/users/:id/lists/:list_id/items',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#128513; Emojis 🔥 VIP Enhanced\n\nAdd one or more items to a personal list. Items can be movies, shows, seasons, episodes, or people.\n\n#### Notes\n\nEach list item can optionally accept a `notes` *(255 maximum characters)* field with custom text. The user must be a [**Trakt VIP**](https://trakt.tv/vip) to send `notes`.\n\n#### Limits\n\nIf the user's list item limit is exceeded, a `420` HTTP error code is returned. Use the [**/users/settings**](/reference/users/settings) method to get all limits for a user account. In most cases, upgrading to [**Trakt VIP**](https://trakt.tv/vip) will increase the limits.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n| `people` | array | Array of `person` objects. |",
      operationId: 'Add items to personal list',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    added: { episodes: 2, movies: 1, people: 1, seasons: 1, shows: 1 },
                    existing: { episodes: 0, movies: 0, people: 0, seasons: 0, shows: 0 },
                    list: { item_count: 6, updated_at: '2022-04-27T21:40:41.000Z' },
                    not_found: {
                      episodes: [],
                      movies: [{ ids: { imdb: 'tt0000111' } }],
                      people: [],
                      seasons: [],
                      shows: [],
                    },
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
        '420': {
          description: '',
          headers: {
            'X-Account-Limit': { schema: { type: 'string' } },
            'X-Upgrade-URL': { schema: { type: 'string' } },
            'X-VIP-User': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Add items to personal list',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), list_id: Type.String() })),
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
      toStandardSchemaV1(
        Type.Object(
          {
            episodes: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Optional(
                    Type.Object({
                      imdb: Type.Optional(Type.String()),
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                      tvdb: Type.Optional(Type.Number()),
                    }),
                  ),
                }),
              ),
            ),
            movies: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                  notes: Type.Optional(Type.String()),
                }),
              ),
            ),
            people: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Optional(
                    Type.Object({
                      imdb: Type.Optional(Type.String()),
                      slug: Type.Optional(Type.String()),
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                    }),
                  ),
                  name: Type.Optional(Type.String()),
                }),
              ),
            ),
            seasons: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Optional(
                    Type.Object({
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                      tvdb: Type.Optional(Type.Number()),
                    }),
                  ),
                }),
              ),
            ),
            shows: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Object({ trakt: Type.Optional(Type.Number()) }),
                  notes: Type.Optional(Type.String()),
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                      number: Type.Number(),
                    }),
                  ),
                }),
              ),
            ),
          },
          {
            examples: [
              {
                episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
                movies: [
                  { ids: { trakt: 1 }, notes: 'Amazing movie!' },
                  { ids: { imdb: 'tt0000111' } },
                ],
                people: [
                  {
                    ids: { imdb: 'nm0000313', slug: 'jeff-bridges', tmdb: 1229, trakt: 2 },
                    name: 'Jeff Bridges',
                  },
                ],
                seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
                shows: [
                  { ids: { trakt: 1 } },
                  {
                    ids: { trakt: 1 },
                    notes: "Best season of this show, don't bother watching the rest.",
                    seasons: [{ number: 1 }],
                  },
                  {
                    ids: { trakt: 1 },
                    seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/remove',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nRemove one or more items from a personal list.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n| `people` | array | Array of `person` objects. |',
      operationId: 'Remove items from personal list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    deleted: { episodes: 2, movies: 1, people: 1, seasons: 1, shows: 1 },
                    list: { item_count: 0, updated_at: '2022-04-27T21:40:41.000Z' },
                    not_found: {
                      episodes: [],
                      movies: [{ ids: { imdb: 'tt0000111' } }],
                      people: [],
                      seasons: [],
                      shows: [],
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
      security: [{ oauth2: [] }],
      summary: 'Remove items from personal list',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), list_id: Type.String() })),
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
      toStandardSchemaV1(
        Type.Object(
          {
            episodes: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Optional(
                    Type.Object({
                      imdb: Type.Optional(Type.String()),
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                      tvdb: Type.Optional(Type.Number()),
                    }),
                  ),
                }),
              ),
            ),
            movies: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                }),
              ),
            ),
            people: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Optional(
                    Type.Object({
                      imdb: Type.Optional(Type.String()),
                      slug: Type.Optional(Type.String()),
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                    }),
                  ),
                  name: Type.Optional(Type.String()),
                }),
              ),
            ),
            seasons: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Optional(
                    Type.Object({
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                      tvdb: Type.Optional(Type.Number()),
                    }),
                  ),
                }),
              ),
            ),
            shows: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Object({ trakt: Type.Optional(Type.Number()) }),
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                      number: Type.Number(),
                    }),
                  ),
                }),
              ),
            ),
          },
          {
            examples: [
              {
                episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
                movies: [{ ids: { trakt: 1 } }, { ids: { imdb: 'tt0000111' } }],
                people: [
                  {
                    ids: { imdb: 'nm0000313', slug: 'jeff-bridges', tmdb: 1229, trakt: 2 },
                    name: 'Jeff Bridges',
                  },
                ],
                seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
                shows: [
                  { ids: { trakt: 1 } },
                  { ids: { trakt: 1 }, seasons: [{ number: 1 }] },
                  {
                    ids: { trakt: 1 },
                    seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/reorder',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nReorder all items on a list by sending the updated `rank` of list item ids. Use the [**/users/:id/lists/:list_id/items**](#reference/users/list-items) method to get all list item ids.',
      operationId: 'Reorder items on a list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    list: { item_count: 6, updated_at: '2022-04-27T21:40:41.000Z' },
                    skipped_ids: [12],
                    updated: 6,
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
      summary: 'Reorder items on a list',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), list_id: Type.String() })),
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
      toStandardSchemaV1(
        Type.Object(
          { rank: Type.Optional(Type.Array(Type.Number())) },
          { examples: [{ rank: [923, 324, 98768, 456456, 345, 12, 990] }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/items/:type',
    describeRoute({
      description:
        "#### &#128275; OAuth Optional &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nGet all items on a personal list. Items can be a `movie`, `show`, `season`, `episode`, or `person`. You can optionally specify the `type` parameter with a single value or comma delimited string for multiple item types.\n\n#### Notes\n\nEach list item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nAll list items are sorted by ascending `rank`. We also send `X-Sort-By` and `X-Sort-How` headers which can be used to custom sort the list _**in your app**_ based on the user's preference. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, `votes`, `my_rating`, `random`, `watched`, and `collected`. Values for `X-Sort-How` include `asc` and `desc`.",
      operationId: 'Get items on a personal list',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 101,
                      listed_at: '2014-06-16T06:07:12.000Z',
                      movie: {
                        ids: {
                          imdb: 'tt0076759',
                          slug: 'star-wars-episode-iv-a-new-hope-1977',
                          tmdb: 11,
                          trakt: 12,
                        },
                        title: 'Star Wars: Episode IV - A New Hope',
                        year: 1977,
                      },
                      notes: 'You are part of the rebel alliance and a spy!',
                      rank: 1,
                      type: 'movie',
                    },
                    {
                      id: 102,
                      listed_at: '2014-06-16T06:07:12.000Z',
                      notes: null,
                      rank: 2,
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
                      type: 'show',
                    },
                    {
                      id: 103,
                      listed_at: '2014-06-16T06:07:12.000Z',
                      notes: null,
                      rank: 3,
                      season: { ids: { tmdb: 3572, tvdb: 30272 }, number: 1 },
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
                      type: 'season',
                    },
                    {
                      episode: {
                        ids: { imdb: null, tmdb: 62133, trakt: 2, tvdb: 3859791 },
                        number: 2,
                        season: 0,
                        title: 'Wedding Day',
                      },
                      id: 104,
                      listed_at: '2014-06-17T06:52:03.000Z',
                      notes: null,
                      rank: 4,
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
                      type: 'episode',
                    },
                    {
                      id: 105,
                      listed_at: '2014-06-17T06:52:03.000Z',
                      notes: null,
                      person: {
                        ids: { imdb: 'nm1330560', slug: 'garrett-hedlund', tmdb: 9828, trakt: 1 },
                        name: 'Garrett Hedlund',
                      },
                      rank: 5,
                      type: 'person',
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {
            'X-Private-User': { schema: { type: 'string' } },
            'X-Sort-By': { schema: { type: 'string' } },
            'X-Sort-How': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get items on a personal list',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          list_id: Type.String(),
          type: Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('season'),
            Type.Literal('episode'),
            Type.Literal('person'),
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
  .post(
    '/users/:id/lists/:list_id/like',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nVotes help determine popular lists. Only one like is allowed per list per user.',
      operationId: 'Like a list',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Like a list',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), list_id: Type.String() })),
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
    '/users/:id/lists/:list_id/like',
    describeRoute({
      description: '#### &#128274; OAuth Required\n\nRemove a like on a list.',
      operationId: 'Remove like on a list',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Remove like on a list',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), list_id: Type.String() })),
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
    '/users/:id/lists/:list_id/likes',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional &#128196; Pagination\n\nReturns all users who liked a list.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      liked_at: '2014-09-01T09:10:11.000Z',
                      user: {
                        ids: { slug: 'sean' },
                        name: 'Sean Rudford',
                        private: false,
                        username: 'sean',
                        vip: true,
                        vip_ep: false,
                      },
                    },
                    {
                      liked_at: '2014-09-01T09:10:11.000Z',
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
      summary: 'Get all users who liked a list',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), list_id: Type.String() })),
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
    '/users/:id/ratings/:type/:rating',
    describeRoute({
      description:
        "#### &#128275; OAuth Optional &#128196; Pagination Optional &#10024; Extended Info\n\nGet a user's ratings filtered by `type`. You can optionally filter for a specific `rating` between 1 and 10. Send a comma separated string for `rating` if you need multiple ratings.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      episode: {
                        ids: { imdb: 'tt1683084', tmdb: 62118, trakt: 49, tvdb: 2639411 },
                        number: 1,
                        season: 4,
                        title: 'Box Cutter',
                      },
                      rated_at: '2014-09-01T09:10:11.000Z',
                      rating: 10,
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
                      type: 'episode',
                    },
                    {
                      episode: {
                        ids: { imdb: 'tt1683095', tmdb: 62127, trakt: 56, tvdb: 4127161 },
                        number: 8,
                        season: 4,
                        title: 'Hermanos',
                      },
                      rated_at: '2014-09-01T09:10:11.000Z',
                      rating: 10,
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
                      type: 'episode',
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/users/sean/ratings/episodes\n```',
          headers: {},
        },
      },
      summary: 'Get ratings',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([
            Type.Literal('movies'),
            Type.Literal('shows'),
            Type.Literal('seasons'),
            Type.Literal('episodes'),
            Type.Literal('all'),
          ]),
          rating: Type.Union([
            Type.Literal('1'),
            Type.Literal('2'),
            Type.Literal('3'),
            Type.Literal('4'),
            Type.Literal('5'),
            Type.Literal('6'),
            Type.Literal('7'),
            Type.Literal('8'),
            Type.Literal('9'),
            Type.Literal('10'),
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
    '/users/:id/recommendations/:type/:sort',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nReturns the top 50 items a user personally recommendeds to others. These recommendations are used to enchance Trakt's social recommendation algorithm. Apps should encourage user's to build their personal recommendations so the algorithm keeps getting better.\n\n#### Notes\n\nEach recommendation contains a `notes` field explaining why the user recommended the item.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 101,
                      listed_at: '2014-09-01T09:10:11.000Z',
                      notes: 'I AM THE DANGER!',
                      rank: 1,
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
                      type: 'show',
                    },
                    {
                      id: 102,
                      listed_at: '2014-09-01T09:10:11.000Z',
                      notes: 'Atmospheric for days.',
                      rank: 2,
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
                      type: 'show',
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/users/justin/recommendations/shows\n```',
          headers: {
            'X-Sort-By': { schema: { type: 'string' } },
            'X-Sort-How': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get personal recommendations',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]),
          sort: Type.Union([
            Type.Literal('rank'),
            Type.Literal('added'),
            Type.Literal('released'),
            Type.Literal('title'),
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
    '/users/:id/stats',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional\n\nReturns stats about the movies, shows, and episodes a user has watched, collected, and rated.',
      operationId: 'Get stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    episodes: {
                      collected: 117,
                      comments: 14,
                      minutes: 17330,
                      plays: 552,
                      ratings: 64,
                      watched: 534,
                    },
                    movies: {
                      collected: 933,
                      comments: 28,
                      minutes: 15650,
                      plays: 155,
                      ratings: 256,
                      watched: 114,
                    },
                    network: { followers: 4, following: 11, friends: 1 },
                    ratings: {
                      distribution: {
                        '1': 18,
                        '2': 1,
                        '3': 4,
                        '4': 1,
                        '5': 10,
                        '6': 9,
                        '7': 37,
                        '8': 37,
                        '9': 57,
                        '10': 215,
                      },
                      total: 389,
                    },
                    seasons: { comments: 1, ratings: 6 },
                    shows: { collected: 7, comments: 20, ratings: 63, watched: 16 },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get stats',
      tags: ['Users'],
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
    '/users/:id/watched/:type',
    describeRoute({
      description:
        "#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns all movies or shows a user has watched sorted by most plays.\n\nIf `type` is set to _shows_ and you add `?extended=noseasons` to the URL, it won't return season or episode info.\n\nEach `movie` and `show` object contains `last_watched_at` and `last_updated_at` timestamps. Since users can set custom dates when they watched movies and episodes, it is possible for `last_watched_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movies and shows if you see a newer timestamp.\n\nEach `show` object contains a `reset_at` timestamp. If not `null`, this is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      last_updated_at: '2014-10-11T17:00:54.000Z',
                      last_watched_at: '2014-10-11T17:00:54.000Z',
                      plays: 56,
                      reset_at: null,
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
                    {
                      last_updated_at: '2014-10-12T17:00:54.000Z',
                      last_watched_at: '2014-10-12T17:00:54.000Z',
                      plays: 23,
                      reset_at: '2019-10-12T17:00:54.000Z',
                      show: {
                        ids: {
                          imdb: 'tt1266020',
                          slug: 'parks-and-recreation',
                          tmdb: 8592,
                          trakt: 4,
                          tvdb: 84912,
                        },
                        title: 'Parks and Recreation',
                        year: 2009,
                      },
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/users/sean/watched/shows?extended=noseasons\n```',
          headers: {},
        },
      },
      summary: 'Get watched',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]),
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
    '/users/:id/watching',
    describeRoute({
      description:
        '#### &#128275; OAuth Optional &#10024; Extended Info\n\nReturns a movie or episode if the user is currently watching something.  If they are not, it returns no data and a `204` HTTP status code.',
      operationId: 'Get watching',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    action: 'checkin',
                    expires_at: '2014-10-23T08:36:02.000Z',
                    movie: {
                      ids: { imdb: 'tt1650062', slug: 'super-8-2011', tmdb: 37686, trakt: 2 },
                      title: 'Super 8',
                      year: 2011,
                    },
                    started_at: '2014-10-23T06:44:02.000Z',
                    type: 'movie',
                  },
                },
              },
            },
          },
          description: 'Currently watching a `movie`.',
          headers: {},
        },
        '204': { description: 'Not watching anything.', headers: {} },
      },
      summary: 'Get watching',
      tags: ['Users'],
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
    '/users/:id/watchlist/:type/:sort',
    describeRoute({
      description:
        "#### &#128275; OAuth Optional &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nReturns all items in a user's watchlist filtered by type.\n\n#### Notes\n\nEach watchlist item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nBy default, all list items are sorted by `rank` `asc`. We send `X-Applied-Sort-By` and `X-Applied-Sort-How` headers to indicate how the results are actually being sorted.\n\nWe also send `X-Sort-By` and `X-Sort-How` headers which indicate the user's sort preference. Use these to to custom sort the watchlist _**in your app**_ for more advanced sort abilities we can't do in the API. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, and `votes`. Values for `X-Sort-How` include `asc` and `desc`.\n\n#### Auto Removal\n\nWhen an item is watched, it will be automatically removed from the watchlist. For shows and seasons, watching 1 episode will remove the entire show or season.\n\n_**The watchlist should not be used as a list of what the user is actively watching.**_\n\nUse a combination of the [**/sync/watched**](/reference/sync/get-watched) and [**/shows/:id/progress**](/reference/shows/watched-progress) methods to get what the user is actively watching.",
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      episode: {
                        ids: { imdb: 'tt1683084', tmdb: 62118, trakt: 49, tvdb: 2639411 },
                        number: 1,
                        season: 4,
                        title: 'Box Cutter',
                      },
                      id: 101,
                      listed_at: '2014-09-01T09:10:11.000Z',
                      notes: null,
                      rank: 1,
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
                      type: 'episode',
                    },
                    {
                      episode: {
                        ids: { imdb: 'tt1683095', tmdb: 62127, trakt: 56, tvdb: 4127161 },
                        number: 8,
                        season: 4,
                        title: 'Hermanos',
                      },
                      id: 102,
                      listed_at: '2014-09-01T09:10:11.000Z',
                      notes: null,
                      rank: 2,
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
                      type: 'episode',
                    },
                  ],
                },
              },
            },
          },
          description: '```\n/users/sean/watchlist/episodes\n```',
          headers: {
            'X-Private-User': { schema: { type: 'string' } },
            'X-Sort-By': { schema: { type: 'string' } },
            'X-Sort-How': { schema: { type: 'string' } },
          },
        },
      },
      summary: 'Get watchlist',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          type: Type.Union([
            Type.Literal('movies'),
            Type.Literal('shows'),
            Type.Literal('seasons'),
            Type.Literal('episodes'),
          ]),
          sort: Type.Union([
            Type.Literal('rank'),
            Type.Literal('added'),
            Type.Literal('released'),
            Type.Literal('title'),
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
