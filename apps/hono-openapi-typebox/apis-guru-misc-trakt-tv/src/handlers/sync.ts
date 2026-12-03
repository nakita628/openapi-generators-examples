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

export const syncHandler = new Hono()
  .post(
    '/sync/collection',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nAdd items to a user\'s collection. Accepts shows, seasons, episodes and movies. If only a show is passed, all episodes for the show will be collected. If seasons are specified, all episodes in those seasons will be collected.\n\nSend a `collected_at` UTC datetime to mark items as collected in the past. You can also send additional metadata about the media itself to have a very accurate collection. Showcase what is available to watch from your epic HD DVD collection down to your downloaded iTunes movies.\n\n**Note:** You can resend items already in your collection and they will be updated with any new values. This includes the `collected_at` and any other metadata.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n\n#### Media Object POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie`, `show`, or `episode` object. |\n| `collected_at` | datetime | UTC datetime when the item was collected. Set to `released` to automatically use the inital release date + runtime *(episodes only)*). |\n| `media_type` | string | Set to `digital`, `bluray`, `hddvd`, `dvd`, `vcd`, `vhs`, `betamax`, or `laserdisc`. |\n| `resolution` | string | Set to `uhd_4k`, `hd_1080p`, `hd_1080i`, `hd_720p`, `sd_480p`, `sd_480i`, `sd_576p`, or `sd_576i`. |\n| `hdr` | string | Set to `dolby_vision`, `hdr10`, `hdr10_plus`, or `hlg`. |\n| `audio` | string | Set to `dolby_digital`, `dolby_digital_plus`, `dolby_digital_plus_atmos`, `dolby_truehd`, `dolby_atmos` *(Dolby TrueHD Atmos)*, `dolby_prologic`, `dts`, `dts_ma`, `dts_hr`, `dts_x`, `auro_3d`, `mp3`, `mp2`, `aac`, `lpcm`, `ogg` *(Ogg Vorbis)*, `ogg_opus`, `wma`, or `flac`. |\n| `audio_channels` | string | Set to `1.0`, `2.0`, `2.1`, `3.0`, `3.1`, `4.0`, `4.1`, `5.0`, `5.1`, `5.1.2`, `5.1.4`, `6.1`, `7.1`, `7.1.2`, `7.1.4`, `9.1`, or `10.1` |\n| `3d` | boolean | Set `true` if in 3D. |',
      operationId: 'Add items to collection',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    added: { episodes: 12, movies: 1 },
                    existing: { episodes: 0, movies: 0 },
                    not_found: {
                      episodes: [],
                      movies: [{ ids: { imdb: 'tt0000111' } }],
                      seasons: [],
                      shows: [],
                    },
                    updated: { episodes: 0, movies: 0 },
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
      summary: 'Add items to collection',
      tags: ['Sync'],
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
                  audio: Type.Optional(Type.String()),
                  audio_channels: Type.Optional(Type.String()),
                  collected_at: Type.Optional(Type.String()),
                  hdr: Type.Optional(Type.String()),
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                  media_type: Type.Optional(Type.String()),
                  resolution: Type.Optional(Type.String()),
                  title: Type.Optional(Type.String()),
                  year: Type.Optional(Type.Number()),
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
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            audio: Type.Optional(Type.String()),
                            audio_channels: Type.Optional(Type.String()),
                            media_type: Type.Optional(Type.String()),
                            number: Type.Number(),
                            resolution: Type.Optional(Type.String()),
                          }),
                        ),
                      ),
                      number: Type.Number(),
                    }),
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
                episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
                movies: [
                  {
                    audio: 'dts_ma',
                    audio_channels: '5.1',
                    collected_at: '2014-09-01T09:10:11.000Z',
                    hdr: 'dolby_vision',
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    media_type: 'digital',
                    resolution: 'uhd_4k',
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                  {
                    ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                    seasons: [
                      {
                        episodes: [
                          {
                            audio: 'dolby_digital_plus',
                            audio_channels: '5.1',
                            media_type: 'bluray',
                            number: 1,
                            resolution: 'hd_1080p',
                          },
                          { number: 2 },
                        ],
                        number: 1,
                      },
                    ],
                    title: 'Mad Men',
                    year: 2007,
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
    '/sync/collection/remove',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nRemove one or more items from a user's collection.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |",
      operationId: 'Remove items from collection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    deleted: { episodes: 12, movies: 1 },
                    not_found: {
                      episodes: [],
                      movies: [{ ids: { imdb: 'tt0000111' } }],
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
      summary: 'Remove items from collection',
      tags: ['Sync'],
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
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                      number: Type.Number(),
                    }),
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
                episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
                movies: [
                  {
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                  {
                    ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                    seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                    title: 'Mad Men',
                    year: 2007,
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
    '/sync/collection/:type',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#10024; Extended Info\n\nGet all collected items in a user's collection. A collected item indicates availability to watch digitally or on physical media.\n\nEach `movie` object contains `collected_at` and `updated_at` timestamps. Since users can set custom dates when they collected movies, it is possible for `collected_at` to be in the past. We also include `updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movie if you see a newer timestamp.\n\nEach `show` object contains `last_collected_at` and `last_updated_at` timestamps. Since users can set custom dates when they collected episodes, it is possible for `last_collected_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the show if you see a newer timestamp.\n\nIf you add `?extended=metadata` to the URL, it will return the additional `media_type`, `resolution`, `hdr`, `audio`, `audio_channels` and '3d' metadata. It will use `null` if the metadata isn't set for an item.",
      operationId: 'Get collection',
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
          description: '```\n/sync/collection/shows?extended=metadata\n```',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get collection',
      tags: ['Sync'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]) }),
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
    '/sync/history',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nAdd items to a user's watch history. Accepts shows, seasons, episodes and movies. If only a show is passed, all episodes for the show will be added. If seasons are specified, only episodes in those seasons will be added.\n\nSend a `watched_at` UTC datetime to mark items as watched in the past. This is useful for syncing past watches from a media center.\n\n**Note:** Please be careful with sending duplicate data. We don't verify the `item` + `watched_at` to ensure it's unique, it is up to your app to veify this and not send duplicate plays.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n\n#### Media Object POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style=\"color:red;\">*</a> | object | `movie`, `show`, or `episode` object. |\n| `watched_at` | datetime | UTC datetime when the item was watched. Set to `released` to automatically use the initial release date + runtime *(episodes only)*. |",
      operationId: 'Add items to watched history',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    added: { episodes: 72, movies: 2 },
                    not_found: {
                      episodes: [],
                      movies: [{ ids: { imdb: 'tt0000111' } }],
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
      },
      security: [{ oauth2: [] }],
      summary: 'Add items to watched history',
      tags: ['Sync'],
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
                  watched_at: Type.Optional(Type.String()),
                }),
              ),
            ),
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
                  watched_at: Type.Optional(Type.String()),
                  year: Type.Optional(Type.Number()),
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
                  watched_at: Type.Optional(Type.String()),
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
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            number: Type.Number(),
                            watched_at: Type.Optional(Type.String()),
                          }),
                        ),
                      ),
                      number: Type.Number(),
                      watched_at: Type.Optional(Type.String()),
                    }),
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
                episodes: [
                  {
                    ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 },
                    watched_at: '2014-09-01T09:10:11.000Z',
                  },
                ],
                movies: [
                  {
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    title: 'Batman Begins',
                    watched_at: '2014-09-01T09:10:11.000Z',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                seasons: [
                  {
                    ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 },
                    watched_at: '2019-01-02T09:10:11.000Z',
                  },
                ],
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
                    seasons: [{ number: 3, watched_at: '2014-09-01T09:10:11.000Z' }],
                    title: 'The Walking Dead',
                    year: 2010,
                  },
                  {
                    ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                    seasons: [
                      {
                        episodes: [
                          { number: 1, watched_at: '2014-09-01T09:10:11.000Z' },
                          { number: 2 },
                        ],
                        number: 1,
                      },
                    ],
                    title: 'Mad Men',
                    year: 2007,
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
    '/sync/history/remove',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nRemove items from a user's watch history including all watches, scrobbles, and checkins. Accepts shows, seasons, episodes and movies. If only a show is passed, all episodes for the show will be removed. If seasons are specified, only episodes in those seasons will be removed.\n\nYou can also send a list of raw history `ids` _(64-bit integers)_ to delete single plays from the watched history. The [**/sync/history**](#reference/sync/get-history) method will return an individual `id` _(64-bit integer)_ for each history item.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n| `ids` | array | Array of history ids. |",
      operationId: 'Remove items from history',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    deleted: { episodes: 72, movies: 2 },
                    not_found: {
                      episodes: [],
                      ids: [23, 42],
                      movies: [{ ids: { imdb: 'tt0000111' } }],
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
      summary: 'Remove items from history',
      tags: ['Sync'],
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
            ids: Type.Optional(Type.Array(Type.Number())),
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
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                      number: Type.Number(),
                    }),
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
                episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
                ids: [4, 8, 15, 16, 23, 42],
                movies: [
                  {
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                  {
                    ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                    seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                    title: 'Mad Men',
                    year: 2007,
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
    '/sync/history/:type/:id',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#128196; Pagination &#10024; Extended Info\n\nReturns movies and episodes that a user has watched, sorted by most recent. You can optionally limit the `type` to `movies` or `episodes`. The `id` _(64-bit integer)_ in each history item uniquely identifies the event and can be used to remove individual events by using the [**/sync/history/remove**](#reference/sync/remove-from-history/get-watched-history) method. The `action` will be set to `scrobble`, `checkin`, or `watch`.\n\nSpecify a `type` and trakt `id` to limit the history for just that item. If the `id` is valid, but there is no history, an empty array will be returned.\n\n| Example URL | Returns watches for... |\n|---|---|\n| `/history/movies/12601` | TRON: Legacy |\n| `/history/shows/1388` | All episodes of Breaking Bad |\n| `/history/seasons/3950` | All episodes of Breaking Bad: Season 1 |\n| `/history/episodes/73482` | Only episode 1 for Breaking Bad: Season 1 |',
      operationId: 'Get watched history',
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
          description: '```\n/sync/history/episodes\n```',
          headers: {
            'X-Pagination-Item-Count': { schema: { type: 'string' } },
            'X-Pagination-Limit': { schema: { type: 'string' } },
            'X-Pagination-Page': { schema: { type: 'string' } },
            'X-Pagination-Page-Count': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get watched history',
      tags: ['Sync'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([
            Type.Literal('movies'),
            Type.Literal('shows'),
            Type.Literal('seasons'),
            Type.Literal('episodes'),
          ]),
          id: Codec(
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
    '/sync/last_activities',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nThis method is a useful first step in the syncing process. We recommended caching these dates locally, then you can compare to know exactly what data has changed recently. This can greatly optimize your syncs so you don't pull down a ton of data only to see nothing has actually changed.\n\n#### Account\n\n`settings_at` is set when the OAuth user updates any of their Trakt settings on the website. `followed_at` is set when another Trakt user follows or unfollows the OAuth user. `following_at` is set when the OAuth user follows or unfollows another Trakt user. `pending_at` is set when the OAuth user follows a private account, which requires their approval. `requested_at` is set when the OAuth user has a private account and someone requests to follow them.",
      operationId: 'Get last activity',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    account: {
                      followed_at: '2020-03-04T03:38:09.000Z',
                      following_at: '2020-03-04T03:38:09.000Z',
                      pending_at: '2020-03-04T03:38:09.000Z',
                      requested_at: '2022-04-27T03:38:09.000Z',
                      settings_at: '2020-03-04T03:38:09.000Z',
                    },
                    all: '2014-11-20T07:01:32.000Z',
                    comments: {
                      blocked_at: '2022-02-22T03:38:09.000Z',
                      liked_at: '2014-11-20T03:38:09.000Z',
                    },
                    episodes: {
                      collected_at: '2014-11-19T22:02:41.000Z',
                      commented_at: '2014-11-20T06:51:30.000Z',
                      paused_at: '2014-11-20T06:51:30.000Z',
                      rated_at: '2014-11-20T06:51:30.000Z',
                      watched_at: '2014-11-20T06:51:30.000Z',
                      watchlisted_at: '2014-11-20T06:51:30.000Z',
                    },
                    lists: {
                      commented_at: '2014-11-20T06:51:30.000Z',
                      liked_at: '2014-11-20T00:36:48.000Z',
                      updated_at: '2014-11-20T06:52:18.000Z',
                    },
                    movies: {
                      collected_at: '2014-11-20T06:51:30.000Z',
                      commented_at: '2014-11-20T06:51:30.000Z',
                      hidden_at: '2016-08-20T06:51:30.000Z',
                      paused_at: '2014-11-20T06:51:30.000Z',
                      rated_at: '2014-11-19T18:32:29.000Z',
                      recommendations_at: '2014-11-19T21:42:41.000Z',
                      watched_at: '2014-11-19T21:42:41.000Z',
                      watchlisted_at: '2014-11-19T21:42:41.000Z',
                    },
                    recommendations: { updated_at: '2014-11-20T06:52:18.000Z' },
                    saved_filters: { updated_at: '2022-06-14T06:52:18.000Z' },
                    seasons: {
                      commented_at: '2014-11-20T06:51:30.000Z',
                      hidden_at: '2016-08-20T06:51:30.000Z',
                      rated_at: '2014-11-19T19:54:24.000Z',
                      watchlisted_at: '2014-11-20T06:51:30.000Z',
                    },
                    shows: {
                      commented_at: '2014-11-20T06:51:30.000Z',
                      hidden_at: '2016-08-20T06:51:30.000Z',
                      rated_at: '2014-11-19T19:50:58.000Z',
                      recommendations_at: '2014-11-20T06:51:30.000Z',
                      watchlisted_at: '2014-11-20T06:51:30.000Z',
                    },
                    watchlist: { updated_at: '2014-11-20T06:52:18.000Z' },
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
      summary: 'Get last activity',
      tags: ['Sync'],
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
  .delete(
    '/sync/playback/:id',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nRemove a playback item from a user's playback progress list. A `404` will be returned if the `id` is invalid.",
      operationId: 'Remove a playback item',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Remove a playback item',
      tags: ['Sync'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
    '/sync/playback/:type',
    describeRoute({
      description:
        '#### &#128274; OAuth Required &#128196; Pagination Optional\n\nWhenever a scrobble is paused, the playback progress is saved. Use this progress to sync up playback across different media centers or apps. For example, you can start watching a movie in a media center, stop it, then resume on your tablet from the same spot. Each item will have the `progress` percentage between 0 and 100.\n\nYou can optionally specify a `type` to only get `movies` or `episodes`.\n\nBy default, all results will be returned. Pagination is optional and can be used for something like an "on deck" feature, or if you only need a limited data set.\n\n**Note:** We only save playback progress for the last 6 months.',
      operationId: 'Get playback progress',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: 13,
                      movie: {
                        ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                        title: 'Batman Begins',
                        year: 2005,
                      },
                      paused_at: '2015-01-25T22:01:32.000Z',
                      progress: 10,
                      type: 'movie',
                    },
                    {
                      episode: {
                        ids: { imdb: '', tmdb: 62131, trakt: 1, tvdb: 3859781 },
                        number: 1,
                        season: 0,
                        title: 'Good Cop Bad Cop',
                      },
                      id: 37,
                      paused_at: '2015-01-25T22:01:32.000Z',
                      progress: 65.5,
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
          description: 'OK',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get playback progress',
      tags: ['Sync'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('episodes')]) }),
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
  .post(
    '/sync/ratings',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nRate one or more items. Accepts shows, seasons, episodes and movies. If only a show is passed, only the show itself will be rated. If seasons are specified, all of those seasons will be rated.\n\nSend a `rated_at` UTC datetime to mark items as rated in the past. This is useful for syncing ratings from a media center.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |\n\n#### Media Object POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie`, `show`, `season`, or `episode` object. |\n| `rating` <span style="color:red;">*</a> | integer | Between 1 and 10. |\n| `rated_at` | datetime | UTC datetime when the item was rated. |',
      operationId: 'Add new ratings',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    added: { episodes: 2, movies: 1, seasons: 1, shows: 1 },
                    not_found: {
                      episodes: [],
                      movies: [{ ids: { imdb: 'tt0000111' }, rating: 10 }],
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
      },
      security: [{ oauth2: [] }],
      summary: 'Add new ratings',
      tags: ['Sync'],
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
                  rating: Type.Optional(Type.Number()),
                }),
              ),
            ),
            movies: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                  rated_at: Type.Optional(Type.String()),
                  rating: Type.Number(),
                  title: Type.Optional(Type.String()),
                  year: Type.Optional(Type.Number()),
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
                  rating: Type.Optional(Type.Number()),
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
                  rating: Type.Optional(Type.Number()),
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(
                        Type.Array(Type.Object({ number: Type.Number(), rating: Type.Number() })),
                      ),
                      number: Type.Number(),
                      rating: Type.Optional(Type.Number()),
                    }),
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
                episodes: [
                  {
                    ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 },
                    rating: 7,
                  },
                ],
                movies: [
                  {
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    rated_at: '2014-09-01T09:10:11.000Z',
                    rating: 5,
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' }, rating: 10 },
                ],
                seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 }, rating: 10 }],
                shows: [
                  {
                    ids: {
                      imdb: 'tt0903747',
                      slug: 'breaking-bad',
                      tmdb: 1396,
                      trakt: 1,
                      tvdb: 81189,
                    },
                    rating: 10,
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
                    seasons: [{ number: 3, rating: 9 }],
                    title: 'The Walking Dead',
                    year: 2010,
                  },
                  {
                    ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                    seasons: [
                      {
                        episodes: [
                          { number: 1, rating: 8 },
                          { number: 2, rating: 8 },
                        ],
                        number: 1,
                      },
                    ],
                    title: 'Mad Men',
                    year: 2007,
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
    '/sync/ratings/remove',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nRemove ratings for one or more items.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |',
      operationId: 'Remove ratings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    deleted: { episodes: 2, movies: 1, seasons: 1, shows: 1 },
                    not_found: {
                      episodes: [],
                      movies: [{ ids: { imdb: 'tt0000111' } }],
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
      summary: 'Remove ratings',
      tags: ['Sync'],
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
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                      number: Type.Number(),
                    }),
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
                episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
                movies: [
                  {
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                  {
                    ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                    seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                    title: 'Mad Men',
                    year: 2007,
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
    '/sync/ratings/:type/:rating',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#128196; Pagination Optional &#10024; Extended Info\n\nGet a user's ratings filtered by `type`. You can optionally filter for a specific `rating` between 1 and 10. Send a comma separated string for `rating` if you need multiple ratings.",
      operationId: 'Get ratings',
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
          description: '```\n/sync/ratings/episodes\n```',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get ratings',
      tags: ['Sync'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
  .post(
    '/sync/recommendations',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#128513; Emojis\n\nIf the user only had 50 movies and TV shows to bring with them on a desert island, what would they be? These recommendations are used to enchance Trakt's social recommendation algorithm. Apps should encourage user's to build their personal recommendations so the algorithm keeps getting better.\n\n#### Notes\n\nEach recommendation can optionally accept a `notes` *(255 maximum characters)* field explaining why the user recommended the item.\n\n#### Limits\n\nIf the user has recommended 50 items already, a `420` HTTP error code is returned. This limit applies to all users.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |",
      operationId: 'Add items to personal recommendations',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    added: { movies: 1, shows: 2 },
                    existing: { movies: 0, shows: 0 },
                    list: { item_count: 3, updated_at: '2022-04-27T21:40:41.000Z' },
                    not_found: { movies: [{ ids: { imdb: 'tt0000111' } }], shows: [] },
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
      summary: 'Add items to personal recommendations',
      tags: ['Sync'],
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
                  notes: Type.Optional(Type.String()),
                  title: Type.Optional(Type.String()),
                  year: Type.Optional(Type.Number()),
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
                  notes: Type.Optional(Type.String()),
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
                    notes: "One of Chritian Bale's most iconic roles.",
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                shows: [
                  {
                    ids: {
                      imdb: 'tt0903747',
                      slug: 'breaking-bad',
                      tmdb: 1396,
                      trakt: 1,
                      tvdb: 81189,
                    },
                    notes: 'I AM THE DANGER!',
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
    '/sync/recommendations/remove',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nRemove items from a user's personal recommendations. These recommendations are used to enchance Trakt's social recommendation algorithm. Apps should encourage user's to build their personal recommendations so the algorithm keeps getting better.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |",
      operationId: 'Remove items from personal recommendations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    deleted: { movies: 1, shows: 1 },
                    list: { item_count: 0, updated_at: '2022-04-27T21:40:41.000Z' },
                    not_found: { movies: [{ ids: { imdb: 'tt0000111' } }], shows: [] },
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
      summary: 'Remove items from personal recommendations',
      tags: ['Sync'],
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
            shows: Type.Optional(
              Type.Array(
                Type.Object({
                  ids: Type.Optional(
                    Type.Object({
                      imdb: Type.Optional(Type.String()),
                      slug: Type.Optional(Type.String()),
                      tmdb: Type.Optional(Type.Number()),
                      trakt: Type.Optional(Type.Number()),
                      tvdb: Type.Optional(Type.Number()),
                    }),
                  ),
                  title: Type.Optional(Type.String()),
                  year: Type.Optional(Type.Number()),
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
    '/sync/recommendations/reorder',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nReorder all items on a user's personal recommendations by sending the updated `rank` of list item ids. Use the [**/sync/recommendations**](#reference/sync/get-personal-recommendations) method to get all list item ids.",
      operationId: 'Reorder personally recommended items',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    list: { item_count: 3, updated_at: '2022-04-27T21:40:41.000Z' },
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
      summary: 'Reorder personally recommended items',
      tags: ['Sync'],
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
    '/sync/recommendations/:type/:sort',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nIf the user only had 50 movies and TV shows to bring with them on a desert island, what would they be? These recommendations are used to enchance Trakt's social recommendation algorithm. Apps should encourage user's to build their personal recommendations so the algorithm keeps getting better.\n\n#### Notes\n\nEach recommendation contains a `notes` field explaining why the user recommended the item.",
      operationId: 'Get personal recommendations',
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
          description: '```\n/sync/recommendations/shows\n```',
          headers: {
            'X-Sort-By': { schema: { type: 'string' } },
            'X-Sort-How': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get personal recommendations',
      tags: ['Sync'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
    '/sync/watched/:type',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#10024; Extended Info\n\nReturns all movies or shows a user has watched sorted by most plays.\n\nIf `type` is set to _shows_ and you add `?extended=noseasons` to the URL, it won't return season or episode info.\n\nEach `movie` and `show` object contains `last_watched_at` and `last_updated_at` timestamps. Since users can set custom dates when they watched movies and episodes, it is possible for `last_watched_at` to be in the past. We also include `last_updated_at` to help sync Trakt data with your app. Cache this timestamp locally and only re-process the movies and shows if you see a newer timestamp.\n\nEach `show` object contains a `reset_at` timestamp. If not `null`, this is when the user started re-watching the show. Your app can adjust the progress by ignoring episodes with a `last_watched_at` prior to the `reset_at`.",
      operationId: 'Get watched',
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
                      reset_at: '2019-08-12T17:00:54.000Z',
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
          description: '```\n/sync/watched/shows?extended=noseasons\n```',
          headers: {},
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get watched',
      tags: ['Sync'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]) }),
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
    '/sync/watchlist',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#128513; Emojis 🔥 VIP Enhanced\n\nAdd one of more items to a user's watchlist. Accepts shows, seasons, episodes and movies. If only a show is passed, only the show itself will be added. If seasons are specified, all of those seasons will be added.\n\n#### Notes\n\nEach watchlist item can optionally accept a `notes` *(255 maximum characters)* field with custom text. The user must be a [**Trakt VIP**](https://trakt.tv/vip) to send `notes`.\n\n#### Limits\n\nIf the user's watchlist limit is exceeded, a `420` HTTP error code is returned. Use the [**/users/settings**](/reference/users/settings) method to get all limits for a user account. In most cases, upgrading to [**Trakt VIP**](https://trakt.tv/vip) will increase the limits.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |",
      operationId: 'Add items to watchlist',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    added: { episodes: 2, movies: 1, seasons: 1, shows: 1 },
                    existing: { episodes: 0, movies: 0, seasons: 0, shows: 0 },
                    list: { item_count: 5, updated_at: '2022-04-27T21:40:41.000Z' },
                    not_found: {
                      episodes: [],
                      movies: [{ ids: { imdb: 'tt0000111' } }],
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
      summary: 'Add items to watchlist',
      tags: ['Sync'],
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
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                  notes: Type.Optional(Type.String()),
                  title: Type.Optional(Type.String()),
                  year: Type.Optional(Type.Number()),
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
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                  notes: Type.Optional(Type.String()),
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                      number: Type.Number(),
                    }),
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
                episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
                movies: [
                  {
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    notes: "One of Chritian Bale's most iconic roles.",
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
                shows: [
                  {
                    ids: {
                      imdb: 'tt0903747',
                      slug: 'breaking-bad',
                      tmdb: 1396,
                      trakt: 1,
                      tvdb: 81189,
                    },
                    notes: 'I AM THE DANGER!',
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
                  {
                    ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                    seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                    title: 'Mad Men',
                    year: 2007,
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
    '/sync/watchlist/remove',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nRemove one or more items from a user's watchlist.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| `movies` | array | Array of `movie` objects. (see examples &#8594;) |\n| `shows` | array | Array of `show` objects. |\n| `seasons` | array | Array of `season` objects. |\n| `episodes` | array | Array of `episode` objects. |",
      operationId: 'Remove items from watchlist',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    deleted: { episodes: 2, movies: 1, seasons: 1, shows: 1 },
                    list: { item_count: 0, updated_at: '2022-04-27T21:40:41.000Z' },
                    not_found: {
                      episodes: [],
                      movies: [{ ids: { imdb: 'tt0000111' } }],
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
      summary: 'Remove items from watchlist',
      tags: ['Sync'],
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
                  ids: Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                    tvdb: Type.Optional(Type.Number()),
                  }),
                  seasons: Type.Array(
                    Type.Object({
                      episodes: Type.Optional(Type.Array(Type.Object({ number: Type.Number() }))),
                      number: Type.Number(),
                    }),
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
                episodes: [{ ids: { imdb: 'tt007404', tmdb: 422183, trakt: 1061, tvdb: 1555111 } }],
                movies: [
                  {
                    ids: { imdb: 'tt0372784', slug: 'batman-begins-2005', tmdb: 272, trakt: 1 },
                    title: 'Batman Begins',
                    year: 2005,
                  },
                  { ids: { imdb: 'tt0000111' } },
                ],
                seasons: [{ ids: { tmdb: 81266, trakt: 140912, tvdb: 703353 } }],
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
                  {
                    ids: { imdb: 'tt0804503', slug: 'mad-men', tmdb: 1104, trakt: 4, tvdb: 80337 },
                    seasons: [{ episodes: [{ number: 1 }, { number: 2 }], number: 1 }],
                    title: 'Mad Men',
                    year: 2007,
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
    '/sync/watchlist/reorder',
    describeRoute({
      description:
        "#### &#128274; OAuth Required\n\nReorder all items on a user's watchlist by sending the updated `rank` of list item ids. Use the [**/sync/watchlist**](#reference/sync/get-watchlist) method to get all list item ids.",
      operationId: 'Reorder watchlist items',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    list: { item_count: 5, updated_at: '2022-04-27T21:40:41.000Z' },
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
      summary: 'Reorder watchlist items',
      tags: ['Sync'],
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
    '/sync/watchlist/:type/:sort',
    describeRoute({
      description:
        "#### &#128274; OAuth Required &#128196; Pagination Optional &#10024; Extended Info &#128513; Emojis\n\nReturns all items in a user's watchlist filtered by type.\n\n#### Notes\n\nEach watchlist item contains a `notes` field with text entered by the user.\n\n#### Sorting Headers\n\nBy default, all list items are sorted by `rank` `asc`. We send `X-Applied-Sort-By` and `X-Applied-Sort-How` headers to indicate how the results are actually being sorted.\n\nWe also send `X-Sort-By` and `X-Sort-How` headers which indicate the user's sort preference. Use these to to custom sort the watchlist _**in your app**_ for more advanced sort abilities we can't do in the API. Values for `X-Sort-By` include `rank`, `added`, `title`, `released`, `runtime`, `popularity`, `percentage`, and `votes`. Values for `X-Sort-How` include `asc` and `desc`.\n\n#### Auto Removal\n\nWhen an item is watched, it will be automatically removed from the watchlist. For shows and seasons, watching 1 episode will remove the entire show or season.\n\n_**The watchlist should not be used as a list of what the user is actively watching.**_\n\nUse a combination of the [**/sync/watched**](/reference/sync/get-watched) and [**/shows/:id/progress**](/reference/shows/watched-progress) methods to get what the user is actively watching.",
      operationId: 'Get watchlist',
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
          description: '```\n/sync/watchlist/episodes\n```',
          headers: {
            'X-Sort-By': { schema: { type: 'string' } },
            'X-Sort-How': { schema: { type: 'string' } },
          },
        },
      },
      security: [{ oauth2: [] }],
      summary: 'Get watchlist',
      tags: ['Sync'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
