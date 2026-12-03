import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  Activity31Schema,
  AlbumSchema,
  CategorySchema,
  ChannelSchema,
  ErrorSchema,
  GroupSchema,
  LegacyErrorSchema,
  OnDemandPageSchema,
  PictureSchema,
  PortfolioSchema,
  PresetsSchema,
  ProjectSchema,
  UploadAttemptSchema,
  UserSchema,
  VideoSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      operationId: 'search_users',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
          description: 'The search results were returned.',
        },
        '500': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'There was an internal search error.',
        },
        '503': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'Search is disabled.',
        },
      },
      summary: 'Search for users',
      tags: ['Users\\Internal'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'date', 'followers', 'relevant', 'videos']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    describeRoute({
      operationId: 'get_user',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: 'The user was returned.',
        },
      },
      summary: 'Get a user',
      tags: ['Users\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id',
    describeRoute({
      operationId: 'edit_user',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
          description: 'The user was edited.',
        },
      },
      summary: 'Edit a user',
      tags: ['Users\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bio: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's bio.",
              jsonSchemaExamples: [
                'This is where you will find videos and news updates from the staff',
              ],
            }),
          ),
          content_filter: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint. You must provide a comma-separated list if you are using a query string or an array if you are using JSON.',
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's custom Vimeo URL slug.",
              jsonSchemaExamples: ['staff'],
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's location.",
              jsonSchemaExamples: ['New York City'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's display name.",
              jsonSchemaExamples: ['Vimeo Staff'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The default password for all future videos that this user uploads. To use this field, the `videos.privacy.view` field must be `password`.',
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          videos: Schema.optionalKey(
            Schema.Struct({
              privacy: Schema.optionalKey(
                Schema.Struct({
                  add: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos uploaded by the user.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  comments: Schema.optionalKey(
                    Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
                      description:
                        'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                    }),
                  ),
                  download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  embed: Schema.optionalKey(
                    Schema.Literals(['private', 'public', 'whitelist']).annotate({
                      description:
                        'The privacy for embed videos. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for adding and removing domains.',
                    }),
                  ),
                  view: Schema.optionalKey(
                    Schema.Literals([
                      'anybody',
                      'contacts',
                      'disable',
                      'nobody',
                      'password',
                      'unlisted',
                      'users',
                    ]).annotate({
                      description:
                        'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums',
    describeRoute({
      operationId: 'get_albums',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AlbumSchema))),
            },
          },
          description: 'The albums were returned.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'A parameter is invalid.',
        },
      },
      summary: 'Get all the albums that belong to a user',
      tags: ['Albums\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'duration', 'videos'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/albums',
    describeRoute({
      operationId: 'create_album',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlbumSchema)),
            },
          },
          description: 'The album was created.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'A parameter is invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't create an album.",
        },
      },
      security: [{ oauth2: ['create'] }],
      summary: 'Create an album',
      tags: ['Albums\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hexadecimal code for the color of the player buttons.',
              jsonSchemaExamples: ['ff66ee'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the album.',
              jsonSchemaExamples: ['Vimeo holiday videos!'],
            }),
          ),
          hide_nav: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to hide Vimeo navigation when displaying the album.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          layout: Schema.optionalKey(
            Schema.Literals(['grid', 'player']).annotate({
              description: 'The type of layout for presenting the album.',
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the album.',
            jsonSchemaExamples: ['Vimeo Holiday Videos!'],
          }),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: "The album's password. Required only if **privacy** is `password`.",
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          privacy: Schema.optionalKey(
            Schema.Literals(['anybody', 'embed_only', 'password']).annotate({
              description: 'The privacy level of the album.',
            }),
          ),
          review_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether album videos should use the review mode URL.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'added_first',
              'added_last',
              'alphabetical',
              'arranged',
              'comments',
              'likes',
              'newest',
              'oldest',
              'plays',
            ]).annotate({ description: "The default sort order of the album's videos." }),
          ),
          theme: Schema.optionalKey(
            Schema.Literals(['dark', 'standard']).annotate({
              description: 'The color theme of the album.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id',
    describeRoute({
      operationId: 'get_album',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlbumSchema)),
            },
          },
          description: 'The album was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such album exists.',
        },
      },
      summary: 'Get a specific album',
      tags: ['Albums\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/albums/:album_id',
    describeRoute({
      operationId: 'delete_album',
      responses: {
        '204': { description: 'The album was deleted.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't delete the album.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such album exists.',
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete an album',
      tags: ['Albums\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/albums/:album_id',
    describeRoute({
      operationId: 'edit_album',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlbumSchema)),
            },
          },
          description: 'The album was edited.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'A parameter is invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "The authenticated user doesn't own the album, the supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such album exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit an album',
      tags: ['Albums\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brand_color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The hexadecimal code for the color of the player buttons.',
              jsonSchemaExamples: ['ff66ee'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the album.',
              jsonSchemaExamples: ['Vimeo holiday videos!'],
            }),
          ),
          domain: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The custom domain a user has selected for their album.',
              jsonSchemaExamples: ['mycustomdomain.com'],
            }),
          ),
          hide_nav: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to hide Vimeo navigation when displaying the album.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          layout: Schema.optionalKey(
            Schema.Literals(['grid', 'player']).annotate({
              description: 'The type of layout for presenting the album.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the album.',
              jsonSchemaExamples: ['Vimeo Holiday Videos!'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: "The album's password. Required only if **privacy** is `password`.",
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          privacy: Schema.optionalKey(
            Schema.Literals(['anybody', 'embed_only', 'password']).annotate({
              description: 'The privacy level of the album.',
            }),
          ),
          review_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether album videos should use the review mode URL.',
              jsonSchemaExamples: ['true'],
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'added_first',
              'added_last',
              'alphabetical',
              'arranged',
              'comments',
              'likes',
              'newest',
              'oldest',
              'plays',
            ]).annotate({ description: "The default sort order of the album's videos." }),
          ),
          theme: Schema.optionalKey(
            Schema.Literals(['dark', 'standard']).annotate({
              description: 'The color theme of the album.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The custom Vimeo URL a user has selected for their album.',
              jsonSchemaExamples: ['my-custom-url'],
            }),
          ),
          use_custom_domain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the user has opted in to use a custom domain for their album.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/custom_thumbnails',
    describeRoute({
      operationId: 'get_album_custom_thumbs',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
          description: 'The custom uploaded thumbnails were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such album exists.',
        },
      },
      summary: 'Get all the custom upload thumbnails of an album',
      tags: ['Albums\\Custom album thumbnails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/albums/:album_id/custom_thumbnails',
    describeRoute({
      operationId: 'create_album_custom_thumb',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom thumbnail was added to the album.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such album exists.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a custom uploaded thumbnail',
      tags: ['Albums\\Custom album thumbnails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id',
    describeRoute({
      operationId: 'get_album_custom_thumbnail',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom thumbnail was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't view this custom thumbnail.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "No such album exists, or it doesn't contain the specified custom thumbnail.",
        },
      },
      summary: 'Get a specific custom uploaded album thumbnail',
      tags: ['Albums\\Custom album thumbnails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          thumbnail_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id',
    describeRoute({
      description: 'This method removes a custom uploaded thumbnail from the specified album.',
      operationId: 'delete_album_custom_thumbnail',
      responses: {
        '204': { description: 'The custom thumbnail was removed.' },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "No such album exists, or it doesn't contain the specified custom thumbnail.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a custom uploaded album thumbnail',
      tags: ['Albums\\Custom album thumbnails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          thumbnail_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/albums/:album_id/custom_thumbnails/:thumbnail_id',
    describeRoute({
      operationId: 'replace_album_custom_thumb',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom thumbnail was replaced.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "No such album exists, or it doesn't contain the specified custom thumbnail.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Replace a custom uploaded album thumbnail',
      tags: ['Albums\\Custom album thumbnails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          thumbnail_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to make this the active album thumbnail.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/logos',
    describeRoute({
      operationId: 'get_album_logos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
          description: 'The custom logos were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such album exists.',
        },
      },
      summary: 'Get all the custom logos of an album',
      tags: ['Albums\\Custom album logos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/albums/:album_id/logos',
    describeRoute({
      operationId: 'create_album_logo',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The logo was added to the album.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such album exists.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a custom album logo',
      tags: ['Albums\\Custom album logos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/logos/:logo_id',
    describeRoute({
      operationId: 'get_album_logo',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom logo was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't view this custom logo.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "No such album exists, or it doesn't contain the specified custom logo.",
        },
      },
      summary: 'Get a specific custom album logo',
      tags: ['Albums\\Custom album logos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          logo_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/albums/:album_id/logos/:logo_id',
    describeRoute({
      description: 'This method removes a custom logo from the specified album.',
      operationId: 'delete_album_logo',
      responses: {
        '204': { description: 'The custom logo was removed.' },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "No such album exists, or it doesn't contain the specified custom logo.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a custom album logo',
      tags: ['Albums\\Custom album logos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          logo_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/albums/:album_id/logos/:logo_id',
    describeRoute({
      operationId: 'replace_album_logo',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom logo was replaced.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "No such album exists, or it doesn't contain the specified custom logo.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Replace a custom album logo',
      tags: ['Albums\\Custom album logos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          logo_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to make this the active album logo.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/videos',
    describeRoute({
      operationId: 'get_album_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such album exists.',
        },
      },
      summary: 'Get all the videos in an album',
      tags: ['Albums\\Album videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          containing_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter1'] })),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'alphabetical',
              'comments',
              'date',
              'default',
              'duration',
              'likes',
              'manual',
              'modified_time',
              'plays',
            ]),
          ),
          weak_search: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['false'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/albums/:album_id/videos',
    describeRoute({
      description:
        'This method replaces all the existing videos in an album with one or more videos.',
      operationId: 'replace_videos_in_album',
      responses: {
        '201': { description: 'The videos were added.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user can't add videos to albums.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such album exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Replace all the videos in an album',
      tags: ['Albums\\Album videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videos: Schema.String.annotate({
            description: 'A comma-separated list of video URIs.',
            jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/albums/:album_id/videos/:video_id',
    describeRoute({
      description:
        'This method gets a single video from an album. You can use this method to determine whether the album contains the specified video.',
      operationId: 'get_album_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The video was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "No such album exists, or the video wasn't found in it.",
        },
      },
      summary: 'Get a specific video in an album',
      tags: ['Albums\\Album videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3706071] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [196367152] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter1'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/albums/:album_id/videos/:video_id',
    describeRoute({
      operationId: 'add_video_to_album',
      responses: {
        '204': { description: 'The video was added.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such album exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a specific video to an album',
      tags: ['Albums\\Album videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [196367152] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/albums/:album_id/videos/:video_id',
    describeRoute({
      operationId: 'remove_video_from_album',
      responses: {
        '204': { description: 'The video was removed.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such album exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a video from an album',
      tags: ['Albums\\Album videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [196367152] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/albums/:album_id/videos/:video_id/set_album_thumbnail',
    describeRoute({
      operationId: 'set_video_as_album_thumbnail',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AlbumSchema)) },
          },
          description: 'The album was updated with a new thumbnail.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "Error code 3429: The authenticated user can't edit the album.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 5000: No such album, or user, or video exists.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 4016: Unexpected error while setting thumbnail.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Set a video as the album thumbnail',
      tags: ['Albums\\Album videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          album_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [196367152] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_code: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The video frame time in seconds to use as the album thumbnail.',
              jsonSchemaExamples: [300],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/appearances',
    describeRoute({
      operationId: 'get_appearances',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
      },
      summary: 'Get all the videos in which a user appears',
      tags: ['Videos\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/categories',
    describeRoute({
      operationId: 'get_category_subscriptions',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategorySchema))),
            },
          },
          description: 'The categories were returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: "Error code 3200: You can't view another user.",
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: 'Get all the categories that a user follows',
      tags: ['Categories\\Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'name'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/categories/:category',
    describeRoute({
      operationId: 'check_if_user_subscribed_to_category',
      responses: { '204': { description: 'The user is following the category.' } },
      security: [{ oauth2: ['private'] }],
      summary: 'Check if a user follows a category',
      tags: ['Categories\\Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/categories/:category',
    describeRoute({
      operationId: 'subscribe_to_category',
      responses: { '204': { description: 'The user was subscribed.' } },
      security: [{ oauth2: ['interact'] }],
      summary: 'Subscribe a user to a single category',
      tags: ['Categories\\Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [0] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/categories/:category',
    describeRoute({
      operationId: 'unsubscribe_from_category',
      responses: { '204': { description: 'The user was unsubscribed.' } },
      security: [{ oauth2: ['interact'] }],
      summary: 'Unsubscribe a user from a category',
      tags: ['Categories\\Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/channels',
    describeRoute({
      operationId: 'get_channel_subscriptions',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ChannelSchema))),
            },
          },
          description: 'The channels were returned.',
        },
        '304': {
          description: 'No channel has been followed since the given `If-Modified-Since` header.',
        },
      },
      summary: 'Get all the channels to which a user subscribes',
      tags: ['Channels\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('moderated')),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'date', 'followers', 'videos']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/channels/:channel_id',
    describeRoute({
      operationId: 'check_if_user_subscribed_to_channel',
      responses: {
        '204': { description: 'The user follows the channel.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists.',
        },
      },
      summary: 'Check if a user follows a channel',
      tags: ['Channels\\Subscriptions and subscribers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [927] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/channels/:channel_id',
    describeRoute({
      operationId: 'subscribe_to_channel',
      responses: {
        '204': { description: 'The user is now a follower of the channel.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Subscribe a user to a specific channel',
      tags: ['Channels\\Subscriptions and subscribers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [927] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/channels/:channel_id',
    describeRoute({
      operationId: 'unsubscribe_from_channel',
      responses: {
        '204': { description: 'The user is no longer a follower of the channel.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Unsubscribe a user from a specific channel',
      tags: ['Channels\\Subscriptions and subscribers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [927] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/customlogos',
    describeRoute({
      operationId: 'get_custom_logos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
          description: 'The custom logos were returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* The user can't view this custom logo.\n* The user can't view custom logos.",
        },
      },
      summary: 'Get all the custom logos that belong to a user',
      tags: ['Embed Presets\\Custom Logos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/customlogos',
    describeRoute({
      operationId: 'create_custom_logo',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom logo was created.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* You can't upload pictures for another user's videos.\n* The user can't add a custom logo.",
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a custom logo',
      tags: ['Embed Presets\\Custom Logos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/customlogos/:logo_id',
    describeRoute({
      operationId: 'get_custom_logo',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom logo was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The user can't view custom logos.",
        },
      },
      summary: 'Get a specific custom logo',
      tags: ['Embed Presets\\Custom Logos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          logo_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/feed',
    describeRoute({
      operationId: 'get_feed',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.activity+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Activity31Schema))),
            },
          },
          description: 'The videos were returned.',
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: "Get all videos in a user's feed",
      tags: ['Users\\Feed'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['280'] })),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'appears',
              'category_featured',
              'channel',
              'facebook_feed',
              'following',
              'group',
              'likes',
              'ondemand_publish',
              'share',
              'tagged_with',
              'twitter_timeline',
              'uploads',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/followers',
    describeRoute({
      operationId: 'get_followers',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
          description: "The user's followers were returned.",
        },
      },
      summary: 'Get all the followers of a user',
      tags: ['Users\\Follows'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/following',
    describeRoute({
      operationId: 'get_user_following',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
          description: 'The followed users were returned.',
        },
      },
      summary: 'Get all the users that a user is following',
      tags: ['Users\\Follows'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('online')),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/following',
    describeRoute({
      operationId: 'follow_users',
      responses: {
        '204': { description: 'The users were followed.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            "* Error code 2205: The request body is empty.\n* Error code 2205: The `users` array is invalid.\n* Error code 2205: The list of users doesn't contain URIs.\n* Error code 2900: A user in the list doesn't exist.\n* Error code 2901: The list contains more than 100 users.",
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user access token is invalid.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "Error code 3417: The current user can't follow other users.",
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Error code 9006: The current user is rate-limited from following other users.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 4005: An unexpected error occurred.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Follow a list of users',
      tags: ['Users\\Follows'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          users: Schema.Array(Schema.String).annotate({
            description: 'An array of user URIs for the list of users to follow.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/following/:follow_user_id',
    describeRoute({
      operationId: 'check_if_user_is_following',
      responses: {
        '204': { description: 'The authenticated user follows the user in question.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The user in question doesn't follow the authenticated user.",
        },
      },
      summary: 'Check if a user is following another user',
      tags: ['Users\\Follows'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          follow_user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3766357] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/following/:follow_user_id',
    describeRoute({
      operationId: 'follow_user',
      responses: {
        '204': { description: 'The user was followed.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user can't add followers.",
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Follow a specific user',
      tags: ['Users\\Follows'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          follow_user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3766357] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/following/:follow_user_id',
    describeRoute({
      operationId: 'unfollow_user',
      responses: { '204': { description: 'The user was unfollowed.' } },
      security: [{ oauth2: ['interact'] }],
      summary: 'Unfollow a user',
      tags: ['Users\\Follows'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          follow_user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [3766357] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/groups',
    describeRoute({
      operationId: 'get_user_groups',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GroupSchema))),
            },
          },
          description: 'The groups were returned.',
        },
      },
      summary: 'Get all the groups that a user has joined',
      tags: ['Groups\\Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('moderated')),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'members', 'videos'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/groups/:group_id',
    describeRoute({
      operationId: 'check_if_user_joined_group',
      responses: {
        '204': { description: 'The user has joined the group.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "* No such group exists.\n* The authenticated user isn't a member of this group.",
        },
      },
      summary: 'Check if a user has joined a group',
      tags: ['Groups\\Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/groups/:group_id',
    describeRoute({
      operationId: 'join_group',
      responses: {
        '204': { description: 'The user joined the group.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "* The authenticated user can't join groups.\n* The group prohibits the authenticated user from joining, either because the group is not public or because the group's privacy setting is `members`.",
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Add a user to a group',
      tags: ['Groups\\Subscription'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/groups/:group_id',
    describeRoute({
      operationId: 'leave_group',
      responses: {
        '204': { description: 'The user left the group.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            'The authenticated user owns the group. To remove this user, first apply a new group owner through PATCH.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Remove a user from a group',
      tags: ['Groups\\Subscription'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1108] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/likes',
    describeRoute({
      operationId: 'get_likes',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
      },
      summary: 'Get all the videos that a user has liked',
      tags: ['Likes\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/likes/:video_id',
    describeRoute({
      operationId: 'check_if_user_liked_video',
      responses: {
        '204': { description: 'The user has liked the video.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The user hasn't liked the video.",
        },
      },
      summary: 'Check if a user has liked a video',
      tags: ['Likes\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/likes/:video_id',
    describeRoute({
      operationId: 'like_video',
      responses: {
        '204': { description: 'The video was liked.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'The authenticated user owns the video.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user can't like videos.",
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Cause a user to like a video',
      tags: ['Likes\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/likes/:video_id',
    describeRoute({
      operationId: 'unlike_video',
      responses: {
        '204': { description: 'The video was unliked.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user can't like videos.",
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Cause a user to unlike a video',
      tags: ['Likes\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/ondemand/pages',
    describeRoute({
      operationId: 'get_user_vods',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnDemandPageSchema))),
            },
          },
          description: 'The On Demand pages were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such user exists.',
        },
      },
      summary: 'Get all the On Demand pages of a user',
      tags: ['On Demand\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literals(['film', 'series'])),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'added',
              'alphabetical',
              'date',
              'modified_time',
              'name',
              'publish.time',
              'rating',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/ondemand/pages',
    describeRoute({
      operationId: 'create_vod',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OnDemandPageSchema)) },
          },
          description: 'The On Demand page was created.',
        },
      },
      summary: 'Create an On Demand page',
      tags: ['On Demand\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepted_currencies: Schema.optionalKey(
            Schema.Literals([
              'AUD',
              'CAD',
              'CHF',
              'DKK',
              'EUR',
              'GBP',
              'JPY',
              'KRW',
              'NOK',
              'PLN',
              'SEK',
              'USD',
            ]).annotate({
              description:
                'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
            }),
          ),
          buy: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the Buy action is active. *Required if `rent.active` is false.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  AUD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in AUD.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  CAD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in CAD.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  CHF: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in CHF.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  DKK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in DKK.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  EUR: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in EUR.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  GBP: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in GBP.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  JPY: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in JPY.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  KRW: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in KRW.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  NOK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in NOK.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  PLN: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in PLN.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  SEK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The purchase price of this video in SEK.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                      jsonSchemaExamples: [2.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          content_rating: Schema.Literals([
            'drugs',
            'language',
            'nudity',
            'safe',
            'unrated',
            'violence',
          ]).annotate({
            description:
              'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
          }),
          description: Schema.String.annotate({
            description: 'The description of the On Demand page.',
            jsonSchemaExamples: [
              'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
            ],
          }),
          domain_link: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The custom domain of the On Demand page.',
              jsonSchemaExamples: ['https://example.com'],
            }),
          ),
          episodes: Schema.optionalKey(
            Schema.Struct({
              buy: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether episodes can be bought.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Struct({
                      USD: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                          jsonSchemaExamples: [1.99],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              rent: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether episodes can be rented',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  period: Schema.optionalKey(
                    Schema.Literals([
                      '1 week',
                      '1 year',
                      '24 hour',
                      '3 month',
                      '30 day',
                      '48 hour',
                      '6 month',
                      '72 hour',
                    ]).annotate({
                      description: 'The period in which this episode can be rented for.',
                    }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Struct({
                      USD: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                          jsonSchemaExamples: [0.99],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "The custom string to use in this On Demand page's Vimeo URL.",
              jsonSchemaExamples: ['darbyforever'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the On Demand page.',
            jsonSchemaExamples: ['Darby Forever'],
          }),
          rent: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the video can be rented. *Required if `buy.active` is false.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              period: Schema.optionalKey(
                Schema.Literals([
                  '1 week',
                  '1 year',
                  '24 hour',
                  '3 month',
                  '30 day',
                  '48 hour',
                  '6 month',
                  '72 hour',
                ]).annotate({ description: 'The period in which this can be rented for.' }),
              ),
              price: Schema.optionalKey(
                Schema.Struct({
                  AUD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in AUD.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  CAD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in CAD.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  CHF: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in CHF.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  DKK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in DKK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  EUR: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in EUR.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  GBP: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in GBP.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  JPY: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in JPY.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  KRW: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in KRW.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  NOK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in NOK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  PLN: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in PLN.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  SEK: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'The rental price of this video in SEK.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                  USD: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                      jsonSchemaExamples: [0.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          subscription: Schema.optionalKey(
            Schema.Struct({
              monthly: Schema.optionalKey(
                Schema.Struct({
                  active: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Struct({
                      USD: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                          jsonSchemaExamples: [9.99],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          type: Schema.Literals(['film', 'series']).annotate({
            description: 'The type of On Demand page.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/ondemand/purchases',
    describeRoute({
      operationId: 'check_if_vod_was_purchased',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
          description: 'You have purchased the On Demand page.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The requested user isn't the same as the authenticated user.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such user or On Demand page exists.',
        },
      },
      security: [{ oauth2: ['purchased'] }],
      summary: 'Check if a user has made a purchase or rental from an On Demand page',
      tags: ['On Demand\\Purchases and Rentals'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/pictures',
    describeRoute({
      operationId: 'get_pictures',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
          description: 'The pictures were returned.',
        },
      },
      summary: 'Get all the pictures that belong to a user',
      tags: ['Users\\Pictures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/pictures',
    describeRoute({
      operationId: 'create_picture',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The user picture was created.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a user picture',
      tags: ['Users\\Pictures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/pictures/:portraitset_id',
    describeRoute({
      operationId: 'get_picture',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The picture was returned.',
        },
      },
      summary: 'Get a specific user picture',
      tags: ['Users\\Pictures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portraitset_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/pictures/:portraitset_id',
    describeRoute({
      operationId: 'delete_picture',
      responses: { '204': { description: 'The picture was deleted.' } },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a user picture',
      tags: ['Users\\Pictures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portraitset_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/pictures/:portraitset_id',
    describeRoute({
      operationId: 'edit_picture',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The picture was edited.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a user picture',
      tags: ['Users\\Pictures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portraitset_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Whether the picture is the user's active portrait.",
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/portfolios',
    describeRoute({
      operationId: 'get_portfolios',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.portfolio+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioSchema))),
            },
          },
          description: 'The portfolios were returned.',
        },
      },
      summary: 'Get all the portfolios that belong to a user',
      tags: ['Portfolios\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/portfolios/:portfolio_id',
    describeRoute({
      operationId: 'get_portfolio',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.portfolio+json': {
              schema: resolver(Schema.toStandardSchemaV1(PortfolioSchema)),
            },
          },
          description: 'The portfolio was returned.',
        },
      },
      summary: 'Get a specific portfolio',
      tags: ['Portfolios\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/portfolios/:portfolio_id/videos',
    describeRoute({
      operationId: 'get_portfolio_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
      },
      summary: 'Get all the videos in a portfolio',
      tags: ['Portfolios\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          containing_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'alphabetical',
              'comments',
              'date',
              'default',
              'likes',
              'manual',
              'plays',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/portfolios/:portfolio_id/videos/:video_id',
    describeRoute({
      operationId: 'get_portfolio_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The video was returned.',
        },
      },
      summary: 'Get a specific video in a portfolio',
      tags: ['Portfolios\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/portfolios/:portfolio_id/videos/:video_id',
    describeRoute({
      operationId: 'add_video_to_portfolio',
      responses: {
        '204': { description: 'The video was added.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The portfolio wasn't found, or the video wasn't found.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a video to a portfolio',
      tags: ['Portfolios\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/portfolios/:portfolio_id/videos/:video_id',
    describeRoute({
      operationId: 'delete_video_from_portfolio',
      responses: {
        '204': { description: 'The video was deleted.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The portfolio wasn't found, or the video wasn't found.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a video from a portfolio',
      tags: ['Portfolios\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/presets',
    describeRoute({
      operationId: 'get_embed_presets',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresetsSchema))),
            },
          },
          description: 'The embed presets were returned.',
        },
      },
      summary: 'Get all the embed presets that a user has created',
      tags: ['Embed Presets\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/presets/:preset_id',
    describeRoute({
      operationId: 'get_embed_preset',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(PresetsSchema)),
            },
          },
          description: 'The embed preset was returned.',
        },
      },
      summary: 'Get a specific embed preset',
      tags: ['Embed Presets\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preset_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/presets/:preset_id',
    describeRoute({
      operationId: 'edit_embed_preset',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(PresetsSchema)),
            },
          },
          description: 'The embed preset was edited.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'The outro type is invalid.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* The preset doesn't exist.\n* The authenticated user doesn't own the preset.",
        },
      },
      summary: 'Edit an embed preset',
      tags: ['Embed Presets\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preset_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outro: Schema.optionalKey(
            Schema.Literal('nothing').annotate({ description: 'Disable the outro.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/presets/:preset_id/videos',
    describeRoute({
      operationId: 'get_embed_preset_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
      },
      summary: 'Get all the videos that have been added to an embed preset',
      tags: ['Embed Presets\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          preset_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/projects',
    describeRoute({
      description: 'This method gets all the projects that belong to the specified user.',
      operationId: 'get_projects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema))),
            },
          },
          description: 'The projects were returned.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user credentials are invalid.',
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: 'Get all the projects that belong to a user',
      tags: ['Projects\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['date', 'default', 'modified_time', 'name'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/projects',
    describeRoute({
      description: 'This method creates a new project for the specified user.',
      operationId: 'create_project',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
          description: 'The project was created.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            '* Error code 2205: The input is empty.\n* Error code 2204: The input is invalid.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "Error code 3200: The authenticated user can't create projects.",
        },
      },
      security: [{ oauth2: ['create'] }],
      summary: 'Create a project',
      tags: ['Projects\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the project.',
            jsonSchemaExamples: ['Rough cuts'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/projects/:project_id',
    describeRoute({
      description: 'This method gets a single project that belongs to the specified user.',
      operationId: 'get_project',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
          description: 'The project was returned.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: 'Get a specific project',
      tags: ['Projects\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/projects/:project_id',
    describeRoute({
      description: 'This method deletes a project and optionally also the videos that it contains.',
      operationId: 'delete_project',
      responses: {
        '204': { description: 'The project was deleted.' },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "Error code 3200: The authenticated user can't delete the project.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a project',
      tags: ['Projects\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          should_delete_clips: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/projects/:project_id',
    describeRoute({
      description: 'This method edits an existing project.',
      operationId: 'edit_project',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
          description: 'The project was edited.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            '* Error code 2204: The input is invalid.\n* Error code 2205: The input is empty.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "Error code 3200: The authenticated user can't edit the project.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a project',
      tags: ['Projects\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the project.',
            jsonSchemaExamples: ['Rough cuts'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/projects/:project_id/videos',
    describeRoute({
      description: 'This method gets all the videos that belong to the specified project.',
      operationId: 'get_project_videos',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: 'Get all the videos in a project',
      tags: ['Projects\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'alphabetical',
              'date',
              'default',
              'duration',
              'last_user_action_event_date',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/projects/:project_id/videos',
    describeRoute({
      description: 'This method adds multiple videos to the specified project.',
      operationId: 'add_videos_to_project',
      responses: {
        '204': { description: 'The videos were added.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 2204: The input is invalid.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 5000: No such project or video exists.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Add a list of videos to a project',
      tags: ['Projects\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uris: Schema.String.annotate({
            jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/projects/:project_id/videos',
    describeRoute({
      description: 'This method removed multiple videos from the specified project.',
      operationId: 'remove_videos_from_project',
      responses: {
        '204': { description: 'The videos were removed.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 2204: The input is invalid.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Remove a list of videos from a project',
      tags: ['Projects\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          should_delete_clips: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['false'] }),
          ),
          uris: Schema.String.annotate({
            jsonSchemaExamples: ['/videos/258684937,/videos/273576296'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/projects/:project_id/videos/:video_id',
    describeRoute({
      description: 'This method adds a single video to the specified project.',
      operationId: 'add_video_to_project',
      responses: {
        '204': { description: 'The video was added.' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 5000: No such user, project, or video exists.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Add a specific video to a project',
      tags: ['Projects\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/projects/:project_id/videos/:video_id',
    describeRoute({
      description: 'This method removes a single video from the specified project.',
      operationId: 'remove_video_from_project',
      responses: {
        '204': { description: 'The video was removed.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 2204: The input is invalid.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 5000: No such video exists in the project.',
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Remove a specific video from a project',
      tags: ['Projects\\Videos'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/uploads/:upload',
    describeRoute({
      operationId: 'get_upload_attempt',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.uploadattempt+json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadAttemptSchema)),
            },
          },
          description: 'The upload attempt was returned.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: "Get a user's upload attempt",
      tags: ['Videos\\Upload'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/uploads/:upload',
    describeRoute({
      operationId: 'complete_streaming_upload',
      responses: {
        '201': { description: 'The streaming upload is complete.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 2502: The format of the video file is invalid.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            "* Error code 5006: The video file doesn't exist.\n* Error code 5007: The signature doesn't exist.\n* Error code 8400: The signature is invalid.",
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Error code 4011: The upload server returns an HTTP status code other than 200.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: "Complete a user's streaming upload",
      tags: ['Videos\\Upload'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [12345] }),
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signature: Schema.String.annotate({
            jsonSchemaExamples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'],
          }),
          video_file_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1234] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/videos',
    describeRoute({
      operationId: 'get_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
        '304': {
          description:
            "This user hasn't created any videos since the given `If-Modified-Since` header.",
        },
      },
      summary: 'Get all the videos that a user has uploaded',
      tags: ['Videos\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          containing_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/videos/258684937'] }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(
            Schema.Literals(['app_only', 'embeddable', 'featured', 'playable']),
          ),
          filter_embeddable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['true'] }),
          ),
          filter_playable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'alphabetical',
              'comments',
              'date',
              'default',
              'duration',
              'last_user_action_event_date',
              'likes',
              'modified_time',
              'plays',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/videos',
    describeRoute({
      description:
        'Begin the video upload process. For more information, see our [upload documentation](https://developer.vimeo.com/api/upload/videos).',
      operationId: 'upload_video',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The upload procedure has begun.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 2205: The body of the request isn't formatted properly.\n* Error code 2204: The request contains invalid parameters.\n* Error code 2204: The request contains invalid body parameters.\n* Error code 2230: The upload type is invalid.\n* Error code 3116: If a `type` payload parameter was supplied instead of `upload.approach`.",
        },
        '401': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 8002: No user is associated with the authentication token.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 4102: The user's allotted quota has been reached.\n* Error code 4101: The user's maximum disk space has been reached.",
        },
        '500': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 4003: There is a problem initiating the upload.',
        },
      },
      summary: 'Upload a video',
      tags: ['Videos\\Upload'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content_rating: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the video.',
              jsonSchemaExamples: ['A celebration of 10 years of Staff Picks.'],
            }),
          ),
          embed: Schema.optionalKey(
            Schema.Struct({
              buttons: Schema.optionalKey(
                Schema.Struct({
                  embed: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Embed button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  fullscreen: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Fullscreen button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  hd: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the HD button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  like: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Like button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  scaling: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Show or hide the Scaling button (shown only in Fullscreen mode).',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  share: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Share button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                  watchlater: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Watch Later button.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                }),
              ),
              color: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The main color of the embed player.',
                  jsonSchemaExamples: ['#1ab7ea'],
                }),
              ),
              logos: Schema.optionalKey(
                Schema.Struct({
                  custom: Schema.optionalKey(
                    Schema.Struct({
                      active: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Show or hide your custom logo.',
                          jsonSchemaExamples: ['true'],
                        }),
                      ),
                      link: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The URL that loads when the user clicks your custom logo.',
                          jsonSchemaExamples: ['https://example.com'],
                        }),
                      ),
                      sticky: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether always to show the custom logo or to hide it after time with the rest of the UI.',
                          jsonSchemaExamples: ['true'],
                        }),
                      ),
                    }),
                  ),
                  vimeo: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Vimeo logo.',
                      jsonSchemaExamples: ['true'],
                    }),
                  ),
                }),
              ),
              playbar: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Show or hide the playbar.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              title: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'Show or hide the video title, or enable the user to determine whether the video title appears.',
                    }),
                  ),
                  owner: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'Show or hide the owner information, or enable the user to determine whether the owner information appears.',
                    }),
                  ),
                  portrait: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'Show or hide the owner portrait, or enable the user to determine whether the owner portrait appears.',
                    }),
                  ),
                }),
              ),
              volume: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Show or hide the volume selector.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
            }),
          ),
          license: Schema.optionalKey(
            Schema.Literals([
              'by',
              'by-nc',
              'by-nc-nd',
              'by-nc-sa',
              'by-nd',
              'by-sa',
              'cc0',
            ]).annotate({ description: 'The Creative Commons license.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The video's default language. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.",
              jsonSchemaExamples: ['en_US'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title of the video.',
              jsonSchemaExamples: ['Celebrating 10 Years of Staff Picks'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password. When you set `privacy.view` to `password`, you must provide the password as an additional parameter.',
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          privacy: Schema.optionalKey(
            Schema.Struct({
              add: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether a user can add the video to an album, channel, or group.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              comments: Schema.optionalKey(
                Schema.Literals(['anybody', 'contacts', 'nobody']).annotate({
                  description: 'The privacy level required to comment on the video.',
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether a user can download the video. Not available to users with a Basic membership',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              embed: Schema.optionalKey(
                Schema.Literals(['private', 'public', 'whitelist']).annotate({
                  description:
                    "The video's embed settings. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for details on adding and removing domains.",
                }),
              ),
              view: Schema.optionalKey(
                Schema.Literals([
                  'anybody',
                  'contacts',
                  'disable',
                  'nobody',
                  'password',
                  'unlisted',
                  'users',
                ]).annotate({
                  description:
                    "The video's privacy setting. When privacy is `users`, `application/json` is the only valid content type. Basic users can't set privacy to `unlisted`.",
                }),
              ),
            }),
          ),
          ratings: Schema.optionalKey(
            Schema.Struct({
              mpaa: Schema.optionalKey(
                Schema.Struct({
                  reason: Schema.optionalKey(
                    Schema.Literals(['at', 'bn', 'n', 'sl', 'ss', 'v']).annotate({
                      description:
                        "The reason for the video's MPAA rating.\n\nOption descriptions:\n * `at` - Adult themes\n * `bn` - Brief nudity\n * `n` - Nudity\n * `sl` - Strong language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                    }),
                  ),
                }),
              ),
              tv: Schema.optionalKey(
                Schema.Struct({
                  reason: Schema.optionalKey(
                    Schema.Literals(['d', 'fv', 'l', 'ss', 'v']).annotate({
                      description:
                        "The reason for the video's TV rating.\n\nOption descriptions:\n * `d` - Suggestive dialogue\n * `fv` - Fantasy violence\n * `l` - Language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                    }),
                  ),
                }),
              ),
            }),
          ),
          review_page: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Enable or disable video review.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
            }),
          ),
          spatial: Schema.optionalKey(
            Schema.Struct({
              director_timeline: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    pitch: Schema.Number.annotate({
                      description: 'The timeline pitch. This value must be between -90 and 90.',
                      jsonSchemaExamples: [70],
                    }),
                    roll: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The timeline roll.' }),
                    ),
                    time_code: Schema.Number.annotate({
                      description: 'The 360 director timeline time code.',
                      jsonSchemaExamples: [5],
                    }),
                    yaw: Schema.Number.annotate({
                      description: 'The timeline yaw. This value must be between 0 and 360.',
                      jsonSchemaExamples: [125],
                    }),
                  }),
                ).annotate({ description: 'The 360 director timeline.' }),
              ),
              field_of_view: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The 360 field of view: default 50, minimum 30, maximum 90.',
                  jsonSchemaExamples: [50],
                }),
              ),
              projection: Schema.optionalKey(
                Schema.Literals([
                  'cubical',
                  'cylindrical',
                  'dome',
                  'equirectangular',
                  'pyramid',
                ]).annotate({ description: 'The 360 spatial projection.' }),
              ),
              stereo_format: Schema.optionalKey(
                Schema.Literals(['left-right', 'mono', 'top-bottom']).annotate({
                  description: 'The 360 spatial stereo format.',
                }),
              ),
            }),
          ),
          upload: Schema.Struct({
            approach: Schema.Literals(['post', 'pull', 'streaming', 'tus']).annotate({
              description: 'The upload approach.',
            }),
            link: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
                jsonSchemaExamples: ['https://example.com/video.mp4'],
              }),
            ),
            redirect_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The app's redirect URL. Use this parameter when `approach` is `post`.",
                jsonSchemaExamples: ['https://example.com'],
              }),
            ),
            size: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The size in bytes of the video to upload.',
                jsonSchemaExamples: ['13623861'],
              }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/videos/:video_id',
    describeRoute({
      operationId: 'check_if_user_owns_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The user owns the video.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user doesn't own the video.",
        },
      },
      summary: 'Check if a user owns a video',
      tags: ['Videos\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/watchlater',
    describeRoute({
      operationId: 'get_watch_later_queue',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
        '304': {
          description:
            "The user hasn't added any videos to their Watch Later queue since the given `If-Modified-Since` header.",
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: "Get all the videos in a user's Watch Later queue",
      tags: ['Watch Later Queue\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literal('embeddable')),
          filter_embeddable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/watchlater/:video_id',
    describeRoute({
      operationId: 'check_watch_later_queue',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
          description: "The video appears in the user's Watch Later queue.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The video doesn't appear in the user's Watch Later queue.",
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: 'Check if a user has added a specific video to their Watch Later queue',
      tags: ['Watch Later Queue\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/watchlater/:video_id',
    describeRoute({
      operationId: 'add_video_to_watch_later',
      responses: { '204': { description: 'The video was added.' } },
      security: [{ oauth2: ['interact'] }],
      summary: "Add a video to a user's Watch Later queue",
      tags: ['Watch Later Queue\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/watchlater/:video_id',
    describeRoute({
      operationId: 'delete_video_from_watch_later',
      responses: { '204': { description: 'The video was deleted.' } },
      security: [{ oauth2: ['interact'] }],
      summary: "Remove a video from a user's Watch Later queue",
      tags: ['Watch Later Queue\\Essentials'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [152184] }),
          video_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [258684937] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
