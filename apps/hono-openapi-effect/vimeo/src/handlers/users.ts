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
      summary: 'Search for users',
      description: 'Information about this method appears below.',
      operationId: 'search_users',
      tags: ['Users\\Internal'],
      responses: {
        '200': {
          description: 'The search results were returned.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
        },
        '500': {
          description: 'There was an internal search error.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '503': {
          description: 'Search is disabled.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Get a user',
      description: 'This method returns the representation of the authenticated user.',
      operationId: 'get_user',
      tags: ['Users\\Essentials'],
      responses: {
        '200': {
          description: "The user's representation was returned.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
        },
      },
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
      summary: 'Edit a user',
      description: 'This method edits the representation of the authenticated user.',
      operationId: 'edit_user',
      tags: ['Users\\Essentials'],
      responses: {
        '200': {
          description: "The user's representation was edited.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
            },
          },
        },
      },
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
                "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
            }),
          ),
          link: Schema.optionalKey(
            Schema.String.annotate({
              description: "The user's custom Vimeo URL.",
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
                'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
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
                        'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
                      jsonSchemaExamples: [true],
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
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  embed: Schema.optionalKey(
                    Schema.Literals(['private', 'public', 'whitelist']).annotate({
                      description:
                        'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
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
      summary: 'Get all the albums that belong to a user',
      description: "This method gets all the albums from the specified user's account.",
      operationId: 'get_albums',
      tags: ['Albums\\Essentials'],
      responses: {
        '200': {
          description: 'The albums were returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AlbumSchema))),
            },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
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
      summary: 'Create an album',
      description: 'This method creates a new album for the specified user.',
      operationId: 'create_album',
      tags: ['Albums\\Essentials'],
      responses: {
        '201': {
          description: 'The album was created.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlbumSchema)),
            },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't create an album.",
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['create'] }],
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
              jsonSchemaExamples: [true],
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
              jsonSchemaExamples: [true],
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
      summary: 'Get a specific album',
      description: 'This method gets a single album.',
      operationId: 'get_album',
      tags: ['Albums\\Essentials'],
      responses: {
        '200': {
          description: 'The album was returned.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlbumSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Delete an album',
      description: "This method deletes an album from the owner's account.",
      operationId: 'delete_album',
      tags: ['Albums\\Essentials'],
      responses: {
        '204': { description: 'The album was deleted.' },
        '403': {
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't delete the album.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['delete'] }],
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
      summary: 'Edit an album',
      description: 'This method edits an album.',
      operationId: 'edit_album',
      tags: ['Albums\\Essentials'],
      responses: {
        '200': {
          description: 'The album was edited.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(AlbumSchema)),
            },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description:
            "The authenticated user doesn't own the album, the supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
              jsonSchemaExamples: [true],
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
              jsonSchemaExamples: [true],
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
              jsonSchemaExamples: [true],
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
      summary: 'Get all the custom upload thumbnails of an album',
      description: 'This method gets all the custom uploaded thumbnails from the specified album.',
      operationId: 'get_album_custom_thumbs',
      tags: ['Albums\\Custom album thumbnails'],
      responses: {
        '200': {
          description: 'The custom uploaded thumbnails were returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
        },
        '403': {
          description:
            'Error code 3200: The authenticated user cannot access uploaded thumbnails for the specified album.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Add a custom uploaded thumbnail',
      description:
        'This method adds an image file as a custom thumbnail to the specified album. For information on how to upload the thumbnail, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      operationId: 'create_album_custom_thumb',
      tags: ['Albums\\Custom album thumbnails'],
      responses: {
        '201': {
          description: 'The custom thumbnail was added to the album.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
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
      summary: 'Get a specific custom uploaded album thumbnail',
      description: 'This method returns all the videos associated with the specified tag.',
      operationId: 'get_album_custom_thumbnail',
      tags: ['Albums\\Custom album thumbnails'],
      responses: {
        '200': {
          description: 'The custom thumbnail was returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't view this custom thumbnail.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "No such album exists, or it doesn't contain the specified custom thumbnail.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Remove a custom uploaded album thumbnail',
      description: 'This method removes a custom uploaded thumbnail from the specified album.',
      operationId: 'delete_album_custom_thumbnail',
      tags: ['Albums\\Custom album thumbnails'],
      responses: {
        '204': { description: 'The custom thumbnail was removed.' },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "No such album exists, or it doesn't contain the specified custom thumbnail.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Replace a custom uploaded album thumbnail',
      description:
        'This method replaces the specified custom uploaded album thumbnail with a new image file. For information on how to upload the thumbnail, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      operationId: 'replace_album_custom_thumb',
      tags: ['Albums\\Custom album thumbnails'],
      responses: {
        '200': {
          description: 'The custom thumbnail was replaced.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "No such album exists, or it doesn't contain the specified custom thumbnail.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
              jsonSchemaExamples: [true],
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
      summary: 'Get all the custom logos of an album',
      description: 'This method gets all the custom logos from the specified album.',
      operationId: 'get_album_logos',
      tags: ['Albums\\Custom album logos'],
      responses: {
        '200': {
          description: 'The custom logos were returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Add a custom album logo',
      description:
        'This method adds an image file as a custom logo to the specified album. For information on how to upload the logo, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      operationId: 'create_album_logo',
      tags: ['Albums\\Custom album logos'],
      responses: {
        '201': {
          description: 'The logo was added to the album.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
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
      summary: 'Get a specific custom album logo',
      description: 'This method gets a single custom logo from the specified album.',
      operationId: 'get_album_logo',
      tags: ['Albums\\Custom album logos'],
      responses: {
        '200': {
          description: 'The custom logo was returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't view this custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: "No such album exists, or it doesn't contain the specified custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Remove a custom album logo',
      description: 'This method removes a custom logo from the specified album.',
      operationId: 'delete_album_logo',
      tags: ['Albums\\Custom album logos'],
      responses: {
        '204': { description: 'The custom logo was removed.' },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: "No such album exists, or it doesn't contain the specified custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Replace a custom album logo',
      description:
        'This method replaces the specified custom album logo with a new image file. For information on how to upload the logo, see our\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails) guide, and follow the same steps.',
      operationId: 'replace_album_logo',
      tags: ['Albums\\Custom album logos'],
      responses: {
        '200': {
          description: 'The custom logo was replaced.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: "No such album exists, or it doesn't contain the specified custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
              jsonSchemaExamples: [true],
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
      summary: 'Get all the videos in an album',
      description: 'This method gets all the videos from the specified album.',
      operationId: 'get_album_videos',
      tags: ['Albums\\Album videos'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
              .annotate({ jsonSchemaExamples: [true] }),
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
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/albums/:album_id/videos',
    describeRoute({
      summary: 'Replace all the videos in an album',
      description:
        'This method replaces all the existing videos in an album with one or more videos.',
      operationId: 'replace_videos_in_album',
      tags: ['Albums\\Album videos'],
      responses: {
        '201': { description: 'The videos were added.' },
        '403': {
          description: "The authenticated user can't add videos to albums.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Get a specific video in an album',
      description:
        'This method gets a single video from an album. You can use this method to determine whether the album contains the specified video.',
      operationId: 'get_album_video',
      tags: ['Albums\\Album videos'],
      responses: {
        '200': {
          description: 'The video was returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '404': {
          description: "No such album exists, or the video wasn't found in it.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Add a specific video to an album',
      description: 'This method adds a single video to the specified album.',
      operationId: 'add_video_to_album',
      tags: ['Albums\\Album videos'],
      responses: {
        '204': { description: 'The video was added.' },
        '403': {
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Remove a video from an album',
      description: 'This method removes a video from the specified album.',
      operationId: 'remove_video_from_album',
      tags: ['Albums\\Album videos'],
      responses: {
        '204': { description: 'The video was removed.' },
        '403': {
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Set a video as the album thumbnail',
      description: 'Information about this method appears below.',
      operationId: 'set_video_as_album_thumbnail',
      tags: ['Albums\\Album videos'],
      responses: {
        '200': {
          description: 'The album was updated with a new thumbnail.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AlbumSchema)) },
          },
        },
        '403': {
          description: "Error code 3429: The authenticated user can't edit the album.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Error code 5000: No such album, or user, or video exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'Error code 4016: Unexpected error while setting thumbnail.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Get all the videos in which a user appears',
      description:
        'This method returns all the videos in which the authenticated user has a credited appearance.',
      operationId: 'get_appearances',
      tags: ['Videos\\Essentials'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
      },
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
              .annotate({ jsonSchemaExamples: [true] }),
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
      summary: 'Get all the categories that a user follows',
      description: 'This method gets all the categories to which a particular user has subscribed.',
      operationId: 'get_category_subscriptions',
      tags: ['Categories\\Subscriptions'],
      responses: {
        '200': {
          description: 'The categories were returned.',
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategorySchema))),
            },
          },
        },
        '403': {
          description: "Error code 3200: You can't view another user.",
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['private'] }],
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
      summary: 'Check if a user follows a category',
      description:
        'This method determines whether a particular user is subscribed to the specified category.',
      operationId: 'check_if_user_subscribed_to_category',
      tags: ['Categories\\Subscriptions'],
      responses: { '204': { description: 'The user is following the category.' } },
      security: [{ oauth2: ['private'] }],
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
      summary: 'Subscribe a user to a single category',
      description: 'This method subscribes the current user to a specified category.',
      operationId: 'subscribe_to_category',
      tags: ['Categories\\Subscriptions'],
      responses: { '204': { description: 'The user was subscribed.' } },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Unsubscribe a user from a category',
      description: 'This method unsubscribes the current user from a specified category.',
      operationId: 'unsubscribe_from_category',
      tags: ['Categories\\Subscriptions'],
      responses: { '204': { description: 'The user was unsubscribed.' } },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Get all the channels to which a user subscribes',
      description: 'This method gets all the channels to which the specified user subscribes.',
      operationId: 'get_channel_subscriptions',
      tags: ['Channels\\Essentials'],
      responses: {
        '200': {
          description: 'The channels were returned.',
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ChannelSchema))),
            },
          },
        },
        '304': {
          description: 'No channel has been followed since the given `If-Modified-Since` header.',
        },
      },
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
      summary: 'Check if a user follows a channel',
      description:
        'This method determines whether a specific user is a follower of the channel in question.',
      operationId: 'check_if_user_subscribed_to_channel',
      tags: ['Channels\\Subscriptions and subscribers'],
      responses: {
        '204': { description: 'The user follows the channel.' },
        '404': {
          description: 'No such channel exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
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
      summary: 'Subscribe a user to a specific channel',
      description: 'This method causes a user to become the follower of the channel in question.',
      operationId: 'subscribe_to_channel',
      tags: ['Channels\\Subscriptions and subscribers'],
      responses: {
        '204': { description: 'The user is now a follower of the channel.' },
        '404': {
          description: 'No such channel exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Unsubscribe a user from a specific channel',
      description: 'This method causes a user to stop following the channel in question.',
      operationId: 'unsubscribe_from_channel',
      tags: ['Channels\\Subscriptions and subscribers'],
      responses: {
        '204': { description: 'The user is no longer a follower of the channel.' },
        '404': {
          description: 'No such channel exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Get all the custom logos that belong to a user',
      description: 'This method returns all the custom logos that belong to the specified user.',
      operationId: 'get_custom_logos',
      tags: ['Embed Presets\\Custom logos'],
      responses: {
        '200': {
          description: 'The custom logos were returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
        },
        '403': {
          description:
            "* The authenticated user can't view this particular custom logo.\n* The authenticated user can't view custom logos in general.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Add a custom logo',
      description: "This method adds a custom logo to the specified user's account.",
      operationId: 'create_custom_logo',
      tags: ['Embed Presets\\Custom logos'],
      responses: {
        '201': {
          description: 'The custom logo was created.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description:
            "* The authenticated user can't upload pictures to another user's video.\n* The authenticated user can't add a custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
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
      summary: 'Get a specific custom logo',
      description: 'This method returns a single custom logo belonging to the specified user.',
      operationId: 'get_custom_logo',
      tags: ['Embed Presets\\Custom logos'],
      responses: {
        '200': {
          description: 'The custom logo was returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't view custom logos.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: "Get all the videos in a user's feed",
      description: "This method returns all the videos in the authenticated user's feed.",
      operationId: 'get_feed',
      tags: ['Users\\Feeds'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.activity+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Activity31Schema))),
            },
          },
        },
      },
      security: [{ oauth2: ['private'] }],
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
      summary: 'Get all the followers of a user',
      description: 'This method returns all the followers of the authenticated user.',
      operationId: 'get_followers',
      tags: ['Users\\Followers'],
      responses: {
        '200': {
          description: "The user's followers were returned.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
        },
      },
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
      summary: 'Get all the users that a user is following',
      description: 'This method returns all users that the authenticated user is following.',
      operationId: 'get_user_following',
      tags: ['Users\\Followers'],
      responses: {
        '200': {
          description: 'The followed users were returned.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
        },
      },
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
      summary: 'Follow a list of users',
      description:
        'This method causes the authenticated user to become the follower of multiple users. In the body of the request, specify the list of users to follow as\nan array of URIs, where `user01_id`, `user02_id`, `user03_id`, and so on, are the user IDs of the users in question:\n\n```\n{\n [\n     {"uri" : "/users/{user01_id}"},\n     {"uri" : "/users/{user02_id}"},\n     {"uri" : "/users/{user03_id}"}\n ]\n}\n```',
      operationId: 'follow_users',
      tags: ['Users\\Followers'],
      responses: {
        '204': { description: 'The users were followed.' },
        '400': {
          description:
            "* Error code 2205: The request body is empty, the users array is invalid, or the list of users doesn't contain URIs.\n* Error code 2900: A user in the list doesn't exist.\n* Error code 2901: The list contains more than 100 users.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Error code 8000: The user access token is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "Error code 3417: The authenticated user can't follow other users.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': {
          description:
            'Error code 9006: The authenticated user is rate-limited from following other users.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'Error code 4005: An unexpected error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
            description: 'An array of user IDs for the authenticated user to follow.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/following/:follow_user_id',
    describeRoute({
      summary: 'Check if a user is following another user',
      description:
        'This method determines whether the authenticated user is a follower of the user in question.',
      operationId: 'check_if_user_is_following',
      tags: ['Users\\Followers'],
      responses: {
        '204': { description: 'The authenticated user follows the user in question.' },
        '404': {
          description: "The authenticated user doesn't follow the user in question.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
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
      summary: 'Follow a specific user',
      description:
        'This method causes the authenticated user to become the follower of another user.',
      operationId: 'follow_user',
      tags: ['Users\\Followers'],
      responses: {
        '204': { description: 'The user was followed.' },
        '403': {
          description: "The authenticated user can't add followers.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Unfollow a user',
      description: 'This method causes the authenticated user to stop following another user.',
      operationId: 'unfollow_user',
      tags: ['Users\\Followers'],
      responses: { '204': { description: 'The user was unfollowed.' } },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Get all the groups that a user has joined',
      description: 'This method returns all the groups to which a particular user belongs.',
      operationId: 'get_user_groups',
      tags: ['Groups\\Users'],
      responses: {
        '200': {
          description: 'The groups were returned.',
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GroupSchema))),
            },
          },
        },
      },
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
      summary: 'Check if a user has joined a group',
      description:
        'This method determines whether a particular user belongs to the specified group.',
      operationId: 'check_if_user_joined_group',
      tags: ['Groups\\Users'],
      responses: {
        '204': { description: 'The user belongs to the group.' },
        '404': {
          description:
            "* No such group exists.\n* The authenticated user isn't a member of this group.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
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
      summary: 'Add a user to a group',
      description: 'This method adds a single user to the specified group.',
      operationId: 'join_group',
      tags: ['Groups\\Subscriptions'],
      responses: {
        '204': { description: 'The user joined the group.' },
        '403': {
          description:
            "* The authenticated user can't join groups.\n* The group prohibits the authenticated user from joining, either because the group is not public or because the group's privacy setting is `members`.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Remove a user from a group',
      description: 'This method removes a single user from the specified group.',
      operationId: 'leave_group',
      tags: ['Groups\\Subscriptions'],
      responses: {
        '204': { description: 'The user left the group.' },
        '403': {
          description:
            'The authenticated user owns the group. To remove this user, first apply a new group owner through PATCH.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Get all the videos that a user has liked',
      description: 'This method gets all the videos that the specified user has liked.',
      operationId: 'get_likes',
      tags: ['Likes\\Essentials'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
      },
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
              .annotate({ jsonSchemaExamples: [true] }),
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
      summary: 'Check if a user has liked a video',
      description: 'This method checks if the specified user has liked a particular video.',
      operationId: 'check_if_user_liked_video',
      tags: ['Likes\\Essentials'],
      responses: {
        '204': { description: 'The user has liked the video.' },
        '404': {
          description: "The user hasn't liked the video.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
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
      summary: 'Cause a user to like a video',
      description: 'This method checks if the specified user has liked a particular video.',
      operationId: 'like_video',
      tags: ['Likes\\Essentials'],
      responses: {
        '204': { description: 'The video was liked.' },
        '400': {
          description: 'The authenticated user owns the video.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '403': {
          description: "The authenticated user can't like videos.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Cause a user to unlike a video',
      description:
        'This method causes the specified user to unlike a video that they previously liked.',
      operationId: 'unlike_video',
      tags: ['Likes\\Essentials'],
      responses: {
        '204': { description: 'The video was unliked.' },
        '403': {
          description: "The authenticated user can't like videos.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Get all the On Demand pages of a user',
      description: 'Information about this method appears below.',
      operationId: 'get_user_vods',
      tags: ['On Demand\\Essentials'],
      responses: {
        '200': {
          description: 'The On Demand pages were returned.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OnDemandPageSchema))),
            },
          },
        },
        '404': {
          description: 'No such user exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Create an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'create_vod',
      tags: ['On Demand\\Essentials'],
      responses: {
        '201': {
          description: 'The On Demand page was created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OnDemandPageSchema)) },
          },
        },
      },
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
                  jsonSchemaExamples: [true],
                }),
              ),
              download: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                  jsonSchemaExamples: [true],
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
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                      jsonSchemaExamples: [true],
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
                      jsonSchemaExamples: [true],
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
                  jsonSchemaExamples: [true],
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
                      jsonSchemaExamples: [true],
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
      summary: 'Check if a user has made a purchase or rental from an On Demand page',
      description: 'Information about this method appears below.',
      operationId: 'check_if_vod_was_purchased',
      tags: ['On Demand\\Purchases and Rentals'],
      responses: {
        '200': {
          description: 'You have purchased the On Demand page.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
        },
        '403': {
          description: "The requested user isn't the same as the authenticated user.",
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such user or On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['purchased'] }],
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
      summary: 'Get all the pictures that belong to a user',
      description:
        'This method returns all the portrait images belonging to the authenticated user.',
      operationId: 'get_pictures',
      tags: ['Users\\Pictures'],
      responses: {
        '200': {
          description: 'The portrait images were returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PictureSchema))),
            },
          },
        },
      },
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
      summary: 'Add a user picture',
      description:
        "This method adds a portrait image to the authenticated user's Vimeo account. Send the binary data of the image file to the location that you receive\nfrom the **link** field in the response. For step-by-step instructions, see\n[Working with Thumbnail Uploads](https://developer.vimeo.com/api/upload/thumbnails#uploading-a-thumbnail-step-3).",
      operationId: 'create_picture',
      tags: ['Users\\Pictures'],
      responses: {
        '200': {
          description: 'The portrait image was added.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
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
      summary: 'Get a specific user picture',
      description:
        'This method returns a single portrait image belonging to the authenticated user.',
      operationId: 'get_picture',
      tags: ['Users\\Pictures'],
      responses: {
        '200': {
          description: 'The portrait image was returned.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
      },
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
      summary: 'Delete a user picture',
      description:
        "This method removes a portrait image from the authenticated user's Vimeo account.",
      operationId: 'delete_picture',
      tags: ['Users\\Pictures'],
      responses: { '204': { description: 'The portrait image was removed.' } },
      security: [{ oauth2: ['delete'] }],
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
      summary: 'Edit a user picture',
      description: 'This method edits a portrait image belonging to the authenticated user.',
      operationId: 'edit_picture',
      tags: ['Users\\Pictures'],
      responses: {
        '200': {
          description: 'The portrait image was edited.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(Schema.toStandardSchemaV1(PictureSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
              description: "Whether the picture is the authenticated user's active portrait.",
              jsonSchemaExamples: [true],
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
      summary: 'Get all the portfolios that belong to a user',
      description: "This method gets all the specified user's portfolios.",
      operationId: 'get_portfolios',
      tags: ['Portfolios\\Essentials'],
      responses: {
        '200': {
          description: 'The portfolios were returned.',
          content: {
            'application/vnd.vimeo.portfolio+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PortfolioSchema))),
            },
          },
        },
      },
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
      summary: 'Get a specific portfolio',
      description: 'This method gets a single portfolio from the specified user.',
      operationId: 'get_portfolio',
      tags: ['Portfolios\\Essentials'],
      responses: {
        '200': {
          description: 'The portfolio was returned.',
          content: {
            'application/vnd.vimeo.portfolio+json': {
              schema: resolver(Schema.toStandardSchemaV1(PortfolioSchema)),
            },
          },
        },
      },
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
      summary: 'Get all the videos in a portfolio',
      description: 'This method gets all the videos from the specified portfolio.',
      operationId: 'get_portfolio_videos',
      tags: ['Portfolios\\Videos'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
      },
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
              .annotate({ jsonSchemaExamples: [true] }),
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
      summary: 'Get a specific video in a portfolio',
      description: 'This method gets a single video from the specified portfolio.',
      operationId: 'get_portfolio_video',
      tags: ['Portfolios\\Videos'],
      responses: {
        '200': {
          description: 'The video was returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
        },
      },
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
      summary: 'Add a video to a portfolio',
      description: 'This method adds a video to the specified portfolio.',
      operationId: 'add_video_to_portfolio',
      tags: ['Portfolios\\Videos'],
      responses: {
        '204': { description: 'The video was added.' },
        '404': {
          description: "The portfolio wasn't found, or the video wasn't found.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Remove a video from a portfolio',
      description: 'This method removes a video from the specified portfolio.',
      operationId: 'delete_video_from_portfolio',
      tags: ['Portfolios\\Videos'],
      responses: {
        '204': { description: 'The video was deleted.' },
        '404': {
          description: "The portfolio wasn't found, or the video wasn't found.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Get all the embed presets that a user has created',
      description: 'This method returns all the embed presets that belong to the specified user.',
      operationId: 'get_embed_presets',
      tags: ['Embed Presets\\Essentials'],
      responses: {
        '200': {
          description: 'The embed presets were returned.',
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PresetsSchema))),
            },
          },
        },
      },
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
      summary: 'Get a specific embed preset',
      description: 'This method returns a single embed preset that belongs to the specified user.',
      operationId: 'get_embed_preset',
      tags: ['Embed Presets\\Essentials'],
      responses: {
        '200': {
          description: 'The embed preset was returned.',
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(PresetsSchema)),
            },
          },
        },
      },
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
      summary: 'Edit an embed preset',
      description: 'This method edits an embed present belonging to the specified user.',
      operationId: 'edit_embed_preset',
      tags: ['Embed Presets\\Essentials'],
      responses: {
        '200': {
          description: 'The embed preset was edited.',
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(PresetsSchema)),
            },
          },
        },
        '400': {
          description: 'The outro type is invalid.',
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "* The preset doesn't exist.\n* The authenticated user doesn't own the preset.",
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: 'Get all the videos that have been added to an embed preset',
      description:
        'This method returns all the videos that make use of the specified embed preset.',
      operationId: 'get_embed_preset_videos',
      tags: ['Embed Presets\\Videos'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
      },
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
      summary: 'Get all the projects that belong to a user',
      description: 'This method gets all the projects that belong to the specified user.',
      operationId: 'get_projects',
      tags: ['Projects\\Essentials'],
      responses: {
        '200': {
          description: 'The projects were returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema))),
            },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['private'] }],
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
      summary: 'Create a project',
      description: 'This method creates a new project for the specified user.',
      operationId: 'create_project',
      tags: ['Projects\\Essentials'],
      responses: {
        '201': {
          description: 'The project was created.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '400': {
          description:
            '* Error code 2205: The input is empty.\n* Error code 2204: The input is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "Error code 3200: The authenticated user can't create projects.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['create'] }],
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
      summary: 'Get a specific project',
      description: 'This method gets a single project that belongs to the specified user.',
      operationId: 'get_project',
      tags: ['Projects\\Essentials'],
      responses: {
        '200': {
          description: 'The project was returned.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['private'] }],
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
      summary: 'Delete a project',
      description: 'This method deletes a project and optionally also the videos that it contains.',
      operationId: 'delete_project',
      tags: ['Projects\\Essentials'],
      responses: {
        '204': { description: 'The project was deleted.' },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "Error code 3200: The authenticated user can't delete the project.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['delete'] }],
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
              .annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/projects/:project_id',
    describeRoute({
      summary: 'Edit a project',
      description: 'This method edits an existing project.',
      operationId: 'edit_project',
      tags: ['Projects\\Essentials'],
      responses: {
        '200': {
          description: 'The project was edited.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '400': {
          description:
            '* Error code 2204: The input is invalid.\n* Error code 2205: The input is empty.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "Error code 3200: The authenticated user can't edit the project.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Get all the videos in a project',
      description: 'This method gets all the videos that belong to the specified project.',
      operationId: 'get_project_videos',
      tags: ['Projects\\Videos'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['private'] }],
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
      summary: 'Add a list of videos to a project',
      description: 'This method adds multiple videos to the specified project.',
      operationId: 'add_videos_to_project',
      tags: ['Projects\\Videos'],
      responses: {
        '204': { description: 'The videos were added.' },
        '400': {
          description: 'Error code 2204: The input is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Error code 5000: No such project or video exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Remove a list of videos from a project',
      description: 'This method removed multiple videos from the specified project.',
      operationId: 'remove_videos_from_project',
      tags: ['Projects\\Videos'],
      responses: {
        '204': { description: 'The videos were removed.' },
        '400': {
          description: 'Error code 2204: The input is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
              .annotate({ jsonSchemaExamples: [false] }),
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
      summary: 'Add a specific video to a project',
      description: 'This method adds a single video to the specified project.',
      operationId: 'add_video_to_project',
      tags: ['Projects\\Videos'],
      responses: {
        '204': { description: 'The video was added.' },
        '404': {
          description: 'Error code 5000: No such user, project, or video exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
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
      summary: 'Remove a specific video from a project',
      description: 'This method removes a single video from the specified project.',
      operationId: 'remove_video_from_project',
      tags: ['Projects\\Videos'],
      responses: {
        '204': { description: 'The video was removed.' },
        '400': {
          description: 'Error code 2204: The input is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Error code 5000: No such video exists in the project.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['delete'] }],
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
    '/users/:user_id/uploads/:upload_id',
    describeRoute({
      summary: "Get a user's upload attempt",
      description: 'This method returns all the embed presets that belong to the specified user.',
      operationId: 'get_upload_attempt',
      tags: ['Videos\\Uploads'],
      responses: {
        '200': {
          description: 'The upload attempt was returned.',
          content: {
            'application/vnd.vimeo.uploadattempt+json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadAttemptSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload_id: Schema.String.check(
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
    '/users/:user_id/uploads/:upload_id',
    describeRoute({
      summary: "Complete a user's streaming upload",
      description: 'This method returns all the embed presets that belong to the specified user.',
      operationId: 'complete_streaming_upload',
      tags: ['Videos\\Uploads'],
      responses: {
        '201': { description: 'The streaming upload is complete.' },
        '400': {
          description: 'Error code 2502: The format of the video file is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            '* Error code 5006: No such video file exists.\n* Error code 5007: No such signature exists.\n* Error code 8400: The signature is invalid.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description:
            'Error code 4011: The upload server returned an HTTP status code other than 200.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          upload_id: Schema.String.check(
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
      summary: 'Get all the videos that a user has uploaded',
      description: 'This method returns all the videos that the authenticated user has uploaded.',
      operationId: 'get_videos',
      tags: ['Videos\\Essentials'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
        '304': {
          description:
            "The authenticated user hasn't created any videos since the given **If-Modified-Since** header.",
        },
      },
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
              .annotate({ jsonSchemaExamples: [true] }),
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
              .annotate({ jsonSchemaExamples: [true] }),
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
      summary: 'Upload a video',
      description:
        'This method begins the video upload process for the authenticated user. For more information, see our\n[upload documentation](https://developer.vimeo.com/api/upload/videos).',
      operationId: 'upload_video',
      tags: ['Videos\\Uploads'],
      responses: {
        '201': {
          description: 'The upload procedure has begun.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '400': {
          description:
            "* Error code 2205: The body of the request isn't formatted properly.\n* Error code 2204: The request contains invalid body parameters.\n* Error code 2230: The upload type is invalid.\n* Error code 3116: The **type** payload parameter was supplied instead of **upload.approach**. Use **upload.approach** starting from API version 3.4.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Error code 8002: No user is associated with the access token.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            "* Error code 4102: The authenticated user's allotted quota has been reached.\n* Error code 4101: The authenticated user's maximum disk space has been reached.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Error code 4003: There is a problem initiating the upload.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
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
                'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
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
                      description: 'Whether to show the embed button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  fullscreen: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the fullscreen button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  hd: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether to show the HD button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  like: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Show or hide the Like button.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  scaling: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  share: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether to show the share button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  watchlater: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether to show the watch later button on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              color: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The main color of the embeddable player.',
                  jsonSchemaExamples: ['#1ab7ea'],
                }),
              ),
              logos: Schema.optionalKey(
                Schema.Struct({
                  custom: Schema.optionalKey(
                    Schema.Struct({
                      active: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether to show the active custom logo on the embeddable player.',
                          jsonSchemaExamples: [true],
                        }),
                      ),
                      link: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The URL that loads when the user clicks the custom logo.',
                          jsonSchemaExamples: ['https://example.com'],
                        }),
                      ),
                      sticky: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                          jsonSchemaExamples: [true],
                        }),
                      ),
                    }),
                  ),
                  vimeo: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether to show the Vimeo logo on the embeddable player.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              playbar: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the playbar on the embeddable player.',
                  jsonSchemaExamples: [true],
                }),
              ),
              title: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                    }),
                  ),
                  owner: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                    }),
                  ),
                  portrait: Schema.optionalKey(
                    Schema.Literals(['hide', 'show', 'user']).annotate({
                      description:
                        'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                    }),
                  ),
                }),
              ),
              volume: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to show the volume selector on the embeddable player.',
                  jsonSchemaExamples: [true],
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
            ]).annotate({
              description: 'The Creative Commons license under which the video is offered.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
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
                'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
              jsonSchemaExamples: ['hunter1'],
            }),
          ),
          privacy: Schema.optionalKey(
            Schema.Struct({
              add: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether a user can add the video to an album, channel, or group.',
                  jsonSchemaExamples: [true],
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
                    'Whether a user can download the video. Not available to Vimeo Basic members.',
                  jsonSchemaExamples: [true],
                }),
              ),
              embed: Schema.optionalKey(
                Schema.Literals(['private', 'public', 'whitelist']).annotate({
                  description:
                    "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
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
                    "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
                }),
              ),
            }),
          ),
          review_page: Schema.optionalKey(
            Schema.Struct({
              active: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether to enable video review.',
                  jsonSchemaExamples: [true],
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
                      description:
                        'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                      jsonSchemaExamples: [70],
                    }),
                    roll: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'The 360 director timeline roll.' }),
                    ),
                    time_code: Schema.Number.annotate({
                      description:
                        'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                      jsonSchemaExamples: [5],
                    }),
                    yaw: Schema.Number.annotate({
                      description:
                        'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                      jsonSchemaExamples: [125],
                    }),
                  }),
                ).annotate({ description: 'An array representing the 360 director timeline.' }),
              ),
              field_of_view: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The 360 field of view. This value must be between 30 and 90. The default is 50.',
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
      summary: 'Check if a user owns a video',
      description:
        'This method determines whether a particular user is the owner of the specified video.',
      operationId: 'check_if_user_owns_video',
      tags: ['Videos\\Essentials'],
      responses: {
        '200': {
          description: 'The user owns the video.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '404': {
          description: "The authenticated user doesn't own the video.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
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
      summary: "Get all the videos in a user's Watch Later queue",
      description: "This method gets all the videos from the specified user's Watch Later queue.",
      operationId: 'get_watch_later_queue',
      tags: ['Watch Later Queue\\Essentials'],
      responses: {
        '200': {
          description: 'The videos were returned.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VideoSchema))),
            },
          },
        },
        '304': {
          description:
            "The user hasn't added any videos to their Watch Later queue since the given `If-Modified-Since` header.",
        },
      },
      security: [{ oauth2: ['private'] }],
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
              .annotate({ jsonSchemaExamples: [true] }),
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
      summary: 'Check if a user has added a specific video to their Watch Later queue',
      description:
        "This method checks the specified user's Watch Later queue for a particular video.",
      operationId: 'check_watch_later_queue',
      tags: ['Watch Later Queue\\Essentials'],
      responses: {
        '200': {
          description: "The video appears in the user's Watch Later queue.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '404': {
          description: "The video doesn't appear in the user's Watch Later queue.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['private'] }],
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
      summary: "Add a video to a user's Watch Later queue",
      description: "This method adds a single video to the specified user's Watch Later queue.",
      operationId: 'add_video_to_watch_later',
      tags: ['Watch Later Queue\\Essentials'],
      responses: { '204': { description: 'The video was added.' } },
      security: [{ oauth2: ['interact'] }],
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
      summary: "Remove a video from a user's Watch Later queue",
      description:
        "This method removes a single video from the specified user's Watch Later queue.",
      operationId: 'delete_video_from_watch_later',
      tags: ['Watch Later Queue\\Essentials'],
      responses: { '204': { description: 'The video was deleted.' } },
      security: [{ oauth2: ['interact'] }],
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
