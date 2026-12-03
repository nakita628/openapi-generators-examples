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

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/pause',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nUse this method when the video is paused. The playback progress will be saved and [**/sync/playback**](/reference/sync/playback/) can be used to resume the video from this exact position. Unpause a video by calling the [**/scrobble/start**](/reference/scrobble/start/) method again.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `progress` <span style="color:red;">*</a> | float | Progress percentage between 0 and 100. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |',
      operationId: 'Pause watching in a media center',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    action: 'pause',
                    id: 0,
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
                    progress: 75,
                    sharing: { tumblr: false, twitter: false },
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
      summary: 'Pause watching in a media center',
      tags: ['Scrobble'],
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
            app_date: Type.Optional(Type.String()),
            app_version: Type.Optional(Type.String()),
            movie: Type.Optional(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                ),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
              }),
            ),
            progress: Type.Optional(Type.Number()),
          },
          {
            examples: [
              {
                app_date: '2014-09-22',
                app_version: '1.0',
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
                progress: 75,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/start',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nUse this method when the video initially starts playing or is unpaused. This will remove any playback progress if it exists.\n\n**Note:** A watching status will auto expire after the remaining runtime has elapsed. There is no need to call this method again while continuing to watch the same item.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `progress` <span style="color:red;">*</a> | float | Progress percentage between 0 and 100. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |',
      operationId: 'Start watching in a media center',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    action: 'start',
                    episode: {
                      ids: { imdb: null, tmdb: null, trakt: 856373, tvdb: 362082 },
                      number: 21,
                      season: 9,
                      title: 'Light the Fire of Shandia! Wiper the Warrior',
                    },
                    id: 0,
                    progress: 10,
                    sharing: { tumblr: false, twitter: true },
                    show: {
                      ids: {
                        imdb: 'tt0388629',
                        slug: 'one-piece',
                        tmdb: 37854,
                        trakt: 37696,
                        tvdb: 81797,
                      },
                      title: 'One Piece',
                      year: 1999,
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
      security: [{ oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }],
      summary: 'Start watching in a media center',
      tags: ['Scrobble'],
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
            app_date: Type.Optional(Type.String()),
            app_version: Type.Optional(Type.String()),
            movie: Type.Optional(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                ),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
              }),
            ),
            progress: Type.Optional(Type.Number()),
          },
          {
            examples: [
              {
                app_date: '2014-09-22',
                app_version: '1.0',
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
                progress: 1.25,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/stop',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nUse this method when the video is stopped or finishes playing on its own. If the progress is above 80%, the video will be scrobbled and the `action` will be set to **scrobble**. A unique history `id` (64-bit integer) will be returned and can be used to reference this `scrobble` directly.\n\nIf the progress is less than 80%, it will be treated as a *pause* and the `action` will be set to **pause**. The playback progress will be saved and [**/sync/playback**](/reference/sync/playback/) can be used to resume the video from this exact position.\n\n**Note:** If you prefer to use a threshold higher than 80%, you should use [**/scrobble/pause**](/reference/scrobble/pause/) yourself so it doesn\'t create duplicate scrobbles.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `progress` <span style="color:red;">*</a> | flloat | Progress percentage between 0 and 100. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |\n\n**Note:** If the same item was just scrobbled, a `409` HTTP status code will returned to avoid scrobbling a duplicate. The response will contain a `watched_at` timestamp when the item was last scrobbled and a `expires_at` timestamp when the item can be scrobbled again.',
      operationId: 'Stop or finish watching in a media center',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    action: 'pause',
                    id: 0,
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
                    progress: 75,
                    sharing: { tumblr: false, twitter: false },
                  },
                },
              },
            },
          },
          description: 'Created',
          headers: {},
        },
        '409': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    expires_at: '2014-10-15T23:21:29.000Z',
                    watched_at: '2014-10-15T22:21:29.000Z',
                  },
                },
              },
            },
          },
          description: 'The same item was recently scrobbled.',
          headers: {},
        },
      },
      security: [{ oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }],
      summary: 'Stop or finish watching in a media center',
      tags: ['Scrobble'],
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
            app_date: Type.Optional(Type.String()),
            app_version: Type.Optional(Type.String()),
            movie: Type.Optional(
              Type.Object({
                ids: Type.Optional(
                  Type.Object({
                    imdb: Type.Optional(Type.String()),
                    slug: Type.Optional(Type.String()),
                    tmdb: Type.Optional(Type.Number()),
                    trakt: Type.Optional(Type.Number()),
                  }),
                ),
                title: Type.Optional(Type.String()),
                year: Type.Optional(Type.Number()),
              }),
            ),
            progress: Type.Optional(Type.Number()),
          },
          {
            examples: [
              {
                app_date: '2014-09-22',
                app_version: '1.0',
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
                progress: 99.9,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
