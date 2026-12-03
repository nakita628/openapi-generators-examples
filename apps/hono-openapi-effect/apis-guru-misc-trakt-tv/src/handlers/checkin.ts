import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const checkinHandler = new Hono()
  .post(
    '/checkin',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nCheck into a movie or episode. This should be tied to a user action to manually indicate they are watching something. The item will display as *watching* on the site, then automatically switch to *watched* status once the duration has elapsed. A unique history `id` (64-bit integer) will be returned and can be used to reference this checkin directly.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `sharing`  | object | Control sharing to any connected social networks. (see below &#8595;) |\n| `message`  | string | Message used for sharing. If not sent, it will use the watching string in the user settings. |\n| `venue_id` | string | Foursquare venue ID. |\n| `venue_name` | string | Foursquare venue name. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |\n\n#### Sharing\n\nThe `sharing` object is optional and will apply the user\'s settings if not sent. If `sharing` is sent, each key will override the user\'s setting for that social network. Send `true` to post or `false` to not post on the indicated social network. You can see which social networks a user has connected with the [**/users/settings**](/reference/users/settings) method.\n\n| Key | Type |\n|---|---|\n| `twitter` | boolean |\n| `tumblr` | boolean |\n\n**Note:** If a checkin is already in progress, a `409` HTTP status code will returned. The response will contain an `expires_at` timestamp which is when the user can check in again.',
      operationId: 'Check into an item',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    episode: {
                      ids: { imdb: null, tmdb: null, trakt: 856373, tvdb: 362082 },
                      number: 21,
                      season: 9,
                      title: 'Light the Fire of Shandia! Wiper the Warrior',
                    },
                    id: 3373536622,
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
                    watched_at: '2019-01-20T06:54:36.859Z',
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
              examples: { response: { value: { expires_at: '2014-10-15T22:21:29.000Z' } } },
            },
          },
          description: 'There is already a checkin in progress.',
          headers: {},
        },
      },
      security: [{ oauth2: [] }, { oauth2: [] }, { oauth2: [] }, { oauth2: [] }],
      summary: 'Check into an item',
      tags: ['Checkin'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_date: Schema.optionalKey(Schema.String),
          app_version: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          movie: Schema.optionalKey(
            Schema.Struct({
              ids: Schema.optionalKey(
                Schema.Struct({
                  imdb: Schema.optionalKey(Schema.String),
                  slug: Schema.optionalKey(Schema.String),
                  tmdb: Schema.optionalKey(Schema.Number),
                  trakt: Schema.optionalKey(Schema.Number),
                }),
              ),
              title: Schema.optionalKey(Schema.String),
              year: Schema.optionalKey(Schema.Number),
            }),
          ),
          sharing: Schema.optionalKey(
            Schema.Struct({
              tumblr: Schema.optionalKey(Schema.Boolean),
              twitter: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              app_date: '2014-09-22',
              app_version: '1.0',
              message: 'Guardians of the Galaxy FTW!',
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
              sharing: { tumblr: false, twitter: true },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkin',
    describeRoute({
      description:
        '#### &#128274; OAuth Required\n\nRemoves any active checkins, no need to provide a specific item.',
      operationId: 'Delete any active checkins',
      responses: { '204': { description: 'No Content', headers: {} } },
      security: [{ oauth2: [] }],
      summary: 'Delete any active checkins',
      tags: ['Checkin'],
    }),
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
