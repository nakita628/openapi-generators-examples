import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
        },
        '500': {
          description: 'There was an internal search error.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '503': {
          description: 'Search is disabled.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('date'),
              Type.Literal('followers'),
              Type.Literal('relevant'),
              Type.Literal('videos'),
            ]),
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
            'application/vnd.vimeo.user+json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/vnd.vimeo.user+json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          bio: Type.Optional(
            Type.String({
              description: "The user's bio.",
              examples: ['This is where you will find videos and news updates from the staff'],
            }),
          ),
          content_filter: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint. You must provide a comma-separated list if you're using a query string or an array if you're using JSON.",
            }),
          ),
          link: Type.Optional(
            Type.String({ description: "The user's custom Vimeo URL.", examples: ['staff'] }),
          ),
          location: Type.Optional(
            Type.String({ description: "The user's location.", examples: ['New York City'] }),
          ),
          name: Type.Optional(
            Type.String({ description: "The user's display name.", examples: ['Vimeo Staff'] }),
          ),
          password: Type.Optional(
            Type.String({
              description:
                'The default password for all future videos that this user uploads. To use this field, the **videos.privacy.view** field must be `password`.',
              examples: ['hunter1'],
            }),
          ),
          videos: Type.Optional(
            Type.Object({
              privacy: Type.Optional(
                Type.Object({
                  add: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos that this user uploads.',
                      examples: [true],
                    }),
                  ),
                  comments: Type.Optional(
                    Type.Union(
                      [Type.Literal('anybody'), Type.Literal('contacts'), Type.Literal('nobody')],
                      {
                        description:
                          'Who can comment on the video. This value becomes the default comment setting for all future videos that this user uploads.',
                      },
                    ),
                  ),
                  download: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether a user can download the video. This value becomes the default download setting for all future videos that this user uploads.',
                      examples: [true],
                    }),
                  ),
                  embed: Type.Optional(
                    Type.Union(
                      [Type.Literal('private'), Type.Literal('public'), Type.Literal('whitelist')],
                      {
                        description:
                          'The privacy for embedded videos. The whitelist value enables you to define all valid embeddable domains. See our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for details on adding and removing domains.',
                      },
                    ),
                  ),
                  view: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('anybody'),
                        Type.Literal('contacts'),
                        Type.Literal('disable'),
                        Type.Literal('nobody'),
                        Type.Literal('password'),
                        Type.Literal('unlisted'),
                        Type.Literal('users'),
                      ],
                      {
                        description:
                          'Who can view the video. This value becomes the default view setting for all future videos that this user uploads.',
                      },
                    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AlbumSchema))) },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('date'),
              Type.Literal('duration'),
              Type.Literal('videos'),
            ]),
          ),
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
              schema: resolver(toStandardSchemaV1(AlbumSchema)),
            },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't create an album.",
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['create'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          brand_color: Type.Optional(
            Type.String({
              description: 'The hexadecimal code for the color of the player buttons.',
              examples: ['ff66ee'],
            }),
          ),
          description: Type.Optional(
            Type.String({
              description: 'The description of the album.',
              examples: ['Vimeo holiday videos!'],
            }),
          ),
          hide_nav: Type.Optional(
            Type.Boolean({
              description: 'Whether to hide Vimeo navigation when displaying the album.',
              examples: [true],
            }),
          ),
          layout: Type.Optional(
            Type.Union([Type.Literal('grid'), Type.Literal('player')], {
              description: 'The type of layout for presenting the album.',
            }),
          ),
          name: Type.String({
            description: 'The name of the album.',
            examples: ['Vimeo Holiday Videos!'],
          }),
          password: Type.Optional(
            Type.String({
              description: "The album's password. Required only if **privacy** is `password`.",
              examples: ['hunter1'],
            }),
          ),
          privacy: Type.Optional(
            Type.Union(
              [Type.Literal('anybody'), Type.Literal('embed_only'), Type.Literal('password')],
              { description: 'The privacy level of the album.' },
            ),
          ),
          review_mode: Type.Optional(
            Type.Boolean({
              description: 'Whether album videos should use the review mode URL.',
              examples: [true],
            }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('added_first'),
                Type.Literal('added_last'),
                Type.Literal('alphabetical'),
                Type.Literal('arranged'),
                Type.Literal('comments'),
                Type.Literal('likes'),
                Type.Literal('newest'),
                Type.Literal('oldest'),
                Type.Literal('plays'),
              ],
              { description: "The default sort order of the album's videos." },
            ),
          ),
          theme: Type.Optional(
            Type.Union([Type.Literal('dark'), Type.Literal('standard')], {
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
              schema: resolver(toStandardSchemaV1(AlbumSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(AlbumSchema)),
            },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description:
            "The authenticated user doesn't own the album, the supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          brand_color: Type.Optional(
            Type.String({
              description: 'The hexadecimal code for the color of the player buttons.',
              examples: ['ff66ee'],
            }),
          ),
          description: Type.Optional(
            Type.String({
              description: 'The description of the album.',
              examples: ['Vimeo holiday videos!'],
            }),
          ),
          domain: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The custom domain a user has selected for their album.',
                examples: ['mycustomdomain.com'],
              }),
              Type.Null(),
            ]),
          ),
          hide_nav: Type.Optional(
            Type.Boolean({
              description: 'Whether to hide Vimeo navigation when displaying the album.',
              examples: [true],
            }),
          ),
          layout: Type.Optional(
            Type.Union([Type.Literal('grid'), Type.Literal('player')], {
              description: 'The type of layout for presenting the album.',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'The name of the album.',
              examples: ['Vimeo Holiday Videos!'],
            }),
          ),
          password: Type.Optional(
            Type.String({
              description: "The album's password. Required only if **privacy** is `password`.",
              examples: ['hunter1'],
            }),
          ),
          privacy: Type.Optional(
            Type.Union(
              [Type.Literal('anybody'), Type.Literal('embed_only'), Type.Literal('password')],
              { description: 'The privacy level of the album.' },
            ),
          ),
          review_mode: Type.Optional(
            Type.Boolean({
              description: 'Whether album videos should use the review mode URL.',
              examples: [true],
            }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('added_first'),
                Type.Literal('added_last'),
                Type.Literal('alphabetical'),
                Type.Literal('arranged'),
                Type.Literal('comments'),
                Type.Literal('likes'),
                Type.Literal('newest'),
                Type.Literal('oldest'),
                Type.Literal('plays'),
              ],
              { description: "The default sort order of the album's videos." },
            ),
          ),
          theme: Type.Optional(
            Type.Union([Type.Literal('dark'), Type.Literal('standard')], {
              description: 'The color theme of the album.',
            }),
          ),
          url: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The custom Vimeo URL a user has selected for their album.',
                examples: ['my-custom-url'],
              }),
              Type.Null(),
            ]),
          ),
          use_custom_domain: Type.Optional(
            Type.Boolean({
              description: 'Whether the user has opted in to use a custom domain for their album.',
              examples: [true],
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
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
        },
        '403': {
          description:
            'Error code 3200: The authenticated user cannot access uploaded thumbnails for the specified album.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't view this custom thumbnail.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "No such album exists, or it doesn't contain the specified custom thumbnail.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          thumbnail_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "No such album exists, or it doesn't contain the specified custom thumbnail.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          thumbnail_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "No such album exists, or it doesn't contain the specified custom thumbnail.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          thumbnail_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.Boolean({
              description: 'Whether to make this the active album thumbnail.',
              examples: [true],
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
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't view this custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: "No such album exists, or it doesn't contain the specified custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          logo_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: "No such album exists, or it doesn't contain the specified custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          logo_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't modify this album.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: "No such album exists, or it doesn't contain the specified custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          logo_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.Boolean({
              description: 'Whether to make this the active album logo.',
              examples: [true],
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
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          containing_uri: Type.Optional(Type.String({ examples: ['/videos/258684937'] })),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('embeddable')),
          filter_embeddable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          password: Type.Optional(Type.String({ examples: ['hunter1'] })),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('comments'),
              Type.Literal('date'),
              Type.Literal('default'),
              Type.Literal('duration'),
              Type.Literal('likes'),
              Type.Literal('manual'),
              Type.Literal('modified_time'),
              Type.Literal('plays'),
            ]),
          ),
          weak_search: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          videos: Type.String({
            description: 'A comma-separated list of video URIs.',
            examples: ['/videos/258684937,/videos/273576296'],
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
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '404': {
          description: "No such album exists, or the video wasn't found in it.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
        Type.Object({ password: Type.Optional(Type.String({ examples: ['hunter1'] })) }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such album exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AlbumSchema)) } },
        },
        '403': {
          description: "Error code 3429: The authenticated user can't edit the album.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Error code 5000: No such album, or user, or video exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Error code 4016: Unexpected error while setting thumbnail.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          album_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          time_code: Type.Optional(
            Type.Number({
              description: 'The video frame time in seconds to use as the album thumbnail.',
              examples: [300],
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
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('embeddable')),
          filter_embeddable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('comments'),
              Type.Literal('date'),
              Type.Literal('duration'),
              Type.Literal('likes'),
              Type.Literal('plays'),
            ]),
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
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
        },
        '403': {
          description: "Error code 3200: You can't view another user.",
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['private'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('alphabetical'), Type.Literal('date'), Type.Literal('name')]),
          ),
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
      toStandardSchemaV1(
        Type.Object({
          category: Type.String({ examples: ['animation'] }),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          category: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          category: Type.String({ examples: ['animation'] }),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(ChannelSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('moderated')),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('date'),
              Type.Literal('followers'),
              Type.Literal('videos'),
            ]),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channel_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channel_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          channel_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
        },
        '403': {
          description:
            "* The authenticated user can't view this particular custom logo.\n* The authenticated user can't view custom logos in general.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description:
            "* The authenticated user can't upload pictures to another user's video.\n* The authenticated user can't add a custom logo.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't view custom logos.",
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          logo_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Activity31Schema))),
            },
          },
        },
      },
      security: [{ oauth2: ['private'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          offset: Type.Optional(Type.String({ examples: ['280'] })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('appears'),
              Type.Literal('category_featured'),
              Type.Literal('channel'),
              Type.Literal('facebook_feed'),
              Type.Literal('following'),
              Type.Literal('group'),
              Type.Literal('likes'),
              Type.Literal('ondemand_publish'),
              Type.Literal('share'),
              Type.Literal('tagged_with'),
              Type.Literal('twitter_timeline'),
              Type.Literal('uploads'),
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
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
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
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('online')),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Error code 8000: The user access token is invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: "Error code 3417: The authenticated user can't follow other users.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': {
          description:
            'Error code 9006: The authenticated user is rate-limited from following other users.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description: 'Error code 4005: An unexpected error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          users: Type.Array(Type.String(), {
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          follow_user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          follow_user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          follow_user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(GroupSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('moderated')),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('date'),
              Type.Literal('members'),
              Type.Literal('videos'),
            ]),
          ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          filter: Type.Optional(Type.Literal('embeddable')),
          filter_embeddable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('comments'),
              Type.Literal('date'),
              Type.Literal('duration'),
              Type.Literal('likes'),
              Type.Literal('plays'),
            ]),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '403': {
          description: "The authenticated user can't like videos.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(OnDemandPageSchema))),
            },
          },
        },
        '404': {
          description: 'No such user exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Union([Type.Literal('film'), Type.Literal('series')])),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('added'),
              Type.Literal('alphabetical'),
              Type.Literal('date'),
              Type.Literal('modified_time'),
              Type.Literal('name'),
              Type.Literal('publish.time'),
              Type.Literal('rating'),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OnDemandPageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accepted_currencies: Type.Optional(
            Type.Union(
              [
                Type.Literal('AUD'),
                Type.Literal('CAD'),
                Type.Literal('CHF'),
                Type.Literal('DKK'),
                Type.Literal('EUR'),
                Type.Literal('GBP'),
                Type.Literal('JPY'),
                Type.Literal('KRW'),
                Type.Literal('NOK'),
                Type.Literal('PLN'),
                Type.Literal('SEK'),
                Type.Literal('USD'),
              ],
              {
                description:
                  'An array of accepted currencies.\n\nOption descriptions:\n * `AUD` - Australian Dollar\n * `CAD` - Canadian Dollar\n * `CHF` - Swiss Franc\n * `DKK` - Danish Krone\n * `EUR` - Euro\n * `GBP` - British Pound\n * `JPY` - Japanese Yen\n * `KRW` - South Korean Won\n * `NOK` - Norwegian Krone\n * `PLN` - Polish Zloty\n * `SEK` - Swedish Krona\n * `USD` - US Dollar\n',
              },
            ),
          ),
          buy: Type.Optional(
            Type.Object({
              active: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether the Buy action is active. *Required if `rent.active` is false.',
                  examples: [true],
                }),
              ),
              download: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                  examples: [true],
                }),
              ),
              price: Type.Optional(
                Type.Object({
                  AUD: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in AUD.',
                      examples: [2.99],
                    }),
                  ),
                  CAD: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in CAD.',
                      examples: [2.99],
                    }),
                  ),
                  CHF: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in CHF.',
                      examples: [2.99],
                    }),
                  ),
                  DKK: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in DKK.',
                      examples: [2.99],
                    }),
                  ),
                  EUR: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in EUR.',
                      examples: [2.99],
                    }),
                  ),
                  GBP: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in GBP.',
                      examples: [2.99],
                    }),
                  ),
                  JPY: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in JPY.',
                      examples: [2.99],
                    }),
                  ),
                  KRW: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in KRW.',
                      examples: [2.99],
                    }),
                  ),
                  NOK: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in NOK.',
                      examples: [2.99],
                    }),
                  ),
                  PLN: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in PLN.',
                      examples: [2.99],
                    }),
                  ),
                  SEK: Type.Optional(
                    Type.Number({
                      description: 'The purchase price of this video in SEK.',
                      examples: [2.99],
                    }),
                  ),
                  USD: Type.Optional(
                    Type.Number({
                      description:
                        'The purchase price of this video in USD when `type` is `film`, or the purchase price of the entire collection in USD when `type` is `series`.',
                      examples: [2.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          content_rating: Type.Union(
            [
              Type.Literal('drugs'),
              Type.Literal('language'),
              Type.Literal('nudity'),
              Type.Literal('safe'),
              Type.Literal('unrated'),
              Type.Literal('violence'),
            ],
            {
              description:
                'One or more ratings, either as a comma-separated list or as a JSON array depending on the request format.',
            },
          ),
          description: Type.String({
            description: 'The description of the On Demand page.',
            examples: [
              'DARBY FOREVER follows the fantasies of Darby, a shopgirl at "Bobbins & Notions".',
            ],
          }),
          domain_link: Type.Optional(
            Type.String({
              description: 'The custom domain of the On Demand page.',
              examples: ['https://example.com'],
            }),
          ),
          episodes: Type.Optional(
            Type.Object({
              buy: Type.Optional(
                Type.Object({
                  active: Type.Optional(
                    Type.Boolean({
                      description: 'Whether episodes can be bought.',
                      examples: [true],
                    }),
                  ),
                  download: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                      examples: [true],
                    }),
                  ),
                  price: Type.Optional(
                    Type.Object({
                      USD: Type.Optional(
                        Type.Number({
                          description:
                            'The purchase price per episode. *Required if `episodes.buy.active` is true.',
                          examples: [1.99],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              rent: Type.Optional(
                Type.Object({
                  active: Type.Optional(
                    Type.Boolean({
                      description: 'Whether episodes can be rented',
                      examples: [true],
                    }),
                  ),
                  period: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('1 week'),
                        Type.Literal('1 year'),
                        Type.Literal('24 hour'),
                        Type.Literal('3 month'),
                        Type.Literal('30 day'),
                        Type.Literal('48 hour'),
                        Type.Literal('6 month'),
                        Type.Literal('72 hour'),
                      ],
                      { description: 'The period in which this episode can be rented for.' },
                    ),
                  ),
                  price: Type.Optional(
                    Type.Object({
                      USD: Type.Optional(
                        Type.Number({
                          description:
                            'The default price to rent an episode. This field is applicable only when `type` is `series`. *Required if `episodes.rent.active` is true.',
                          examples: [0.99],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          link: Type.Optional(
            Type.String({
              description: "The custom string to use in this On Demand page's Vimeo URL.",
              examples: ['darbyforever'],
            }),
          ),
          name: Type.String({
            description: 'The name of the On Demand page.',
            examples: ['Darby Forever'],
          }),
          rent: Type.Optional(
            Type.Object({
              active: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether the video can be rented. *Required if `buy.active` is false.',
                  examples: [true],
                }),
              ),
              period: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('1 week'),
                    Type.Literal('1 year'),
                    Type.Literal('24 hour'),
                    Type.Literal('3 month'),
                    Type.Literal('30 day'),
                    Type.Literal('48 hour'),
                    Type.Literal('6 month'),
                    Type.Literal('72 hour'),
                  ],
                  { description: 'The period in which this can be rented for.' },
                ),
              ),
              price: Type.Optional(
                Type.Object({
                  AUD: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in AUD.',
                      examples: [0.99],
                    }),
                  ),
                  CAD: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in CAD.',
                      examples: [0.99],
                    }),
                  ),
                  CHF: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in CHF.',
                      examples: [0.99],
                    }),
                  ),
                  DKK: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in DKK.',
                      examples: [0.99],
                    }),
                  ),
                  EUR: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in EUR.',
                      examples: [0.99],
                    }),
                  ),
                  GBP: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in GBP.',
                      examples: [0.99],
                    }),
                  ),
                  JPY: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in JPY.',
                      examples: [0.99],
                    }),
                  ),
                  KRW: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in KRW.',
                      examples: [0.99],
                    }),
                  ),
                  NOK: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in NOK.',
                      examples: [0.99],
                    }),
                  ),
                  PLN: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in PLN.',
                      examples: [0.99],
                    }),
                  ),
                  SEK: Type.Optional(
                    Type.Number({
                      description: 'The rental price of this video in SEK.',
                      examples: [0.99],
                    }),
                  ),
                  USD: Type.Optional(
                    Type.Number({
                      description:
                        'The rental price of this video in USD when `type` is `film`, or the rental price of the entire collection in USD when `type` is `series`.',
                      examples: [0.99],
                    }),
                  ),
                }),
              ),
            }),
          ),
          subscription: Type.Optional(
            Type.Object({
              monthly: Type.Optional(
                Type.Object({
                  active: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether monthly subscription is active. *Required if `rent.active` and `buy.active` are false.',
                      examples: [true],
                    }),
                  ),
                  price: Type.Optional(
                    Type.Object({
                      USD: Type.Optional(
                        Type.Number({
                          description:
                            'The monthly subscription price in USD. *Required if `subscription.active` is true.',
                          examples: [9.99],
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          type: Type.Union([Type.Literal('film'), Type.Literal('series')], {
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
              schema: resolver(toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
        },
        '403': {
          description: "The requested user isn't the same as the authenticated user.",
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such user or On Demand page exists.',
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['purchased'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          portraitset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          portraitset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          portraitset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Type.Boolean({
              description: "Whether the picture is the authenticated user's active portrait.",
              examples: [true],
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
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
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
              schema: resolver(toStandardSchemaV1(PortfolioSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          portfolio_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          portfolio_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          containing_uri: Type.Optional(Type.String({ examples: ['/videos/258684937'] })),
          filter: Type.Optional(Type.Literal('embeddable')),
          filter_embeddable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('comments'),
              Type.Literal('date'),
              Type.Literal('default'),
              Type.Literal('likes'),
              Type.Literal('manual'),
              Type.Literal('plays'),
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
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          portfolio_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          portfolio_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          portfolio_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PresetsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PresetsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          preset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(PresetsSchema)),
            },
          },
        },
        '400': {
          description: 'The outro type is invalid.',
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "* The preset doesn't exist.\n* The authenticated user doesn't own the preset.",
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          preset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          outro: Type.Optional(Type.Literal('nothing', { description: 'Disable the outro.' })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          preset_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ProjectSchema))) },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['private'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('date'),
              Type.Literal('default'),
              Type.Literal('modified_time'),
              Type.Literal('name'),
            ]),
          ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
        },
        '400': {
          description:
            '* Error code 2205: The input is empty.\n* Error code 2204: The input is invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: "Error code 3200: The authenticated user can't create projects.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['create'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the project.', examples: ['Rough cuts'] }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['private'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: "Error code 3200: The authenticated user can't delete the project.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          should_delete_clips: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
        },
        '400': {
          description:
            '* Error code 2204: The input is invalid.\n* Error code 2205: The input is empty.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: "Error code 3200: The authenticated user can't edit the project.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the project.', examples: ['Rough cuts'] }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))) },
          },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['private'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('date'),
              Type.Literal('default'),
              Type.Literal('duration'),
              Type.Literal('last_user_action_event_date'),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Error code 5000: No such project or video exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
        Type.Object({ uris: Type.String({ examples: ['/videos/258684937,/videos/273576296'] }) }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Error code 5000: No such project exists.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          should_delete_clips: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          uris: Type.String({ examples: ['/videos/258684937,/videos/273576296'] }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['interact'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Error code 8000: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Error code 5000: No such video exists in the project.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['delete'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(UploadAttemptSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          upload_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description:
            '* Error code 5006: No such video file exists.\n* Error code 5007: No such signature exists.\n* Error code 8400: The signature is invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '500': {
          description:
            'Error code 4011: The upload server returned an HTTP status code other than 200.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          upload_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          signature: Type.String({ examples: ['cd89a20adde7a608f3331e71c37bdfa087bacbf3'] }),
          video_file_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          containing_uri: Type.Optional(Type.String({ examples: ['/videos/258684937'] })),
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(
            Type.Union([
              Type.Literal('app_only'),
              Type.Literal('embeddable'),
              Type.Literal('featured'),
              Type.Literal('playable'),
            ]),
          ),
          filter_embeddable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filter_playable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('comments'),
              Type.Literal('date'),
              Type.Literal('default'),
              Type.Literal('duration'),
              Type.Literal('last_user_action_event_date'),
              Type.Literal('likes'),
              Type.Literal('modified_time'),
              Type.Literal('plays'),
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
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '400': {
          description:
            "* Error code 2205: The body of the request isn't formatted properly.\n* Error code 2204: The request contains invalid body parameters.\n* Error code 2230: The upload type is invalid.\n* Error code 3116: The **type** payload parameter was supplied instead of **upload.approach**. Use **upload.approach** starting from API version 3.4.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Error code 8002: No user is associated with the access token.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            "* Error code 4102: The authenticated user's allotted quota has been reached.\n* Error code 4101: The authenticated user's maximum disk space has been reached.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '500': {
          description: 'Error code 4003: There is a problem initiating the upload.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['upload'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          content_rating: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of values describing the content in this video. Find the full list in the [`/contentratings`](https://developer.vimeo.com/api/reference/videos#get_content_ratings) endpoint.',
            }),
          ),
          description: Type.Optional(
            Type.String({
              description: 'The description of the video.',
              examples: ['A celebration of 10 years of Staff Picks.'],
            }),
          ),
          embed: Type.Optional(
            Type.Object({
              buttons: Type.Optional(
                Type.Object({
                  embed: Type.Optional(
                    Type.Boolean({
                      description: 'Whether to show the embed button on the embeddable player.',
                      examples: [true],
                    }),
                  ),
                  fullscreen: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether to show the fullscreen button on the embeddable player.',
                      examples: [true],
                    }),
                  ),
                  hd: Type.Optional(
                    Type.Boolean({
                      description: 'Whether to show the HD button on the embeddable player.',
                      examples: [true],
                    }),
                  ),
                  like: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Like button.',
                      examples: [true],
                    }),
                  ),
                  scaling: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether to show the scaling button on the embeddable player in fullscreen mode.',
                      examples: [true],
                    }),
                  ),
                  share: Type.Optional(
                    Type.Boolean({
                      description: 'Whether to show the share button on the embeddable player.',
                      examples: [true],
                    }),
                  ),
                  watchlater: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether to show the watch later button on the embeddable player.',
                      examples: [true],
                    }),
                  ),
                }),
              ),
              color: Type.Optional(
                Type.String({
                  description: 'The main color of the embeddable player.',
                  examples: ['#1ab7ea'],
                }),
              ),
              logos: Type.Optional(
                Type.Object({
                  custom: Type.Optional(
                    Type.Object({
                      active: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether to show the active custom logo on the embeddable player.',
                          examples: [true],
                        }),
                      ),
                      link: Type.Optional(
                        Type.String({
                          description: 'The URL that loads when the user clicks the custom logo.',
                          examples: ['https://example.com'],
                        }),
                      ),
                      sticky: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the custom logo is always visible on the embeddable player (`true`) or whether the logo appears and disappears with the rest of the UI (`false`).',
                          examples: [true],
                        }),
                      ),
                    }),
                  ),
                  vimeo: Type.Optional(
                    Type.Boolean({
                      description: 'Whether to show the Vimeo logo on the embeddable player.',
                      examples: [true],
                    }),
                  ),
                }),
              ),
              playbar: Type.Optional(
                Type.Boolean({
                  description: 'Whether to show the playbar on the embeddable player.',
                  examples: [true],
                }),
              ),
              title: Type.Optional(
                Type.Object({
                  name: Type.Optional(
                    Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                      description:
                        'How to handle the video title in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the video title.\n * `show` - Show the video title.\n * `user` - Enable the user to decide.\n',
                    }),
                  ),
                  owner: Type.Optional(
                    Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                      description:
                        'How to handle the owner information in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the owner info.\n * `show` - Show the owner info.\n * `user` - Enable the user to decide.\n',
                    }),
                  ),
                  portrait: Type.Optional(
                    Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                      description:
                        'How to handle the owner portrait in the title bar of the embeddable player.\n\nOption descriptions:\n * `hide` - Hide the portrait.\n * `show` - Show the portrait.\n * `user` - Enable the user to decide.\n',
                    }),
                  ),
                }),
              ),
              volume: Type.Optional(
                Type.Boolean({
                  description: 'Whether to show the volume selector on the embeddable player.',
                  examples: [true],
                }),
              ),
            }),
          ),
          license: Type.Optional(
            Type.Union(
              [
                Type.Literal('by'),
                Type.Literal('by-nc'),
                Type.Literal('by-nc-nd'),
                Type.Literal('by-nc-sa'),
                Type.Literal('by-nd'),
                Type.Literal('by-sa'),
                Type.Literal('cc0'),
              ],
              { description: 'The Creative Commons license under which the video is offered.' },
            ),
          ),
          locale: Type.Optional(
            Type.String({
              description:
                "The video's default language. For a full list of supported languages, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.",
              examples: ['en_US'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'The title of the video.',
              examples: ['Celebrating 10 Years of Staff Picks'],
            }),
          ),
          password: Type.Optional(
            Type.String({
              description:
                'The password. When you set **privacy.view** to `password`, you must provide the password as an additional parameter.',
              examples: ['hunter1'],
            }),
          ),
          privacy: Type.Optional(
            Type.Object({
              add: Type.Optional(
                Type.Boolean({
                  description: 'Whether a user can add the video to an album, channel, or group.',
                  examples: [true],
                }),
              ),
              comments: Type.Optional(
                Type.Union(
                  [Type.Literal('anybody'), Type.Literal('contacts'), Type.Literal('nobody')],
                  { description: 'The privacy level required to comment on the video.' },
                ),
              ),
              download: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether a user can download the video. Not available to Vimeo Basic members.',
                  examples: [true],
                }),
              ),
              embed: Type.Optional(
                Type.Union(
                  [Type.Literal('private'), Type.Literal('public'), Type.Literal('whitelist')],
                  {
                    description:
                      "The video's embed setting. Specify the `whitelist` value if you want to provide a list of all valid embed domains; see our [Interacting with Videos](https://developer.vimeo.com/api/guides/videos/interact#set-off-site-privacy) guide for more information.",
                  },
                ),
              ),
              view: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('anybody'),
                    Type.Literal('contacts'),
                    Type.Literal('disable'),
                    Type.Literal('nobody'),
                    Type.Literal('password'),
                    Type.Literal('unlisted'),
                    Type.Literal('users'),
                  ],
                  {
                    description:
                      "The video's privacy setting. When this value is `users`, `application/json` is the only valid content type. Also, Vimeo Basic members can't set this value to `disable` or `unlisted`.",
                  },
                ),
              ),
            }),
          ),
          review_page: Type.Optional(
            Type.Object({
              active: Type.Optional(
                Type.Boolean({ description: 'Whether to enable video review.', examples: [true] }),
              ),
            }),
          ),
          spatial: Type.Optional(
            Type.Object({
              director_timeline: Type.Optional(
                Type.Array(
                  Type.Object({
                    pitch: Type.Number({
                      description:
                        'The 360 director timeline pitch. This value must be between −90 and 90. Required only when **spatial.director_timeline** is defined.',
                      examples: [70],
                    }),
                    roll: Type.Optional(
                      Type.Number({ description: 'The 360 director timeline roll.' }),
                    ),
                    time_code: Type.Number({
                      description:
                        'The 360 director timeline time code. Required only when **spatial.director_timeline** is defined.',
                      examples: [5],
                    }),
                    yaw: Type.Number({
                      description:
                        'The 360 director timeline yaw. This value must be between 0 and 360. Required only when **spatial.director_timeline** is defined.',
                      examples: [125],
                    }),
                  }),
                  { description: 'An array representing the 360 director timeline.' },
                ),
              ),
              field_of_view: Type.Optional(
                Type.Number({
                  description:
                    'The 360 field of view. This value must be between 30 and 90. The default is 50.',
                  examples: [50],
                }),
              ),
              projection: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('cubical'),
                    Type.Literal('cylindrical'),
                    Type.Literal('dome'),
                    Type.Literal('equirectangular'),
                    Type.Literal('pyramid'),
                  ],
                  { description: 'The 360 spatial projection.' },
                ),
              ),
              stereo_format: Type.Optional(
                Type.Union(
                  [Type.Literal('left-right'), Type.Literal('mono'), Type.Literal('top-bottom')],
                  { description: 'The 360 spatial stereo format.' },
                ),
              ),
            }),
          ),
          upload: Type.Object({
            approach: Type.Union(
              [
                Type.Literal('post'),
                Type.Literal('pull'),
                Type.Literal('streaming'),
                Type.Literal('tus'),
              ],
              { description: 'The upload approach.' },
            ),
            link: Type.Optional(
              Type.String({
                description:
                  'The public URL at which the video is hosted. The URL must be valid for at least 24 hours. Use this parameter when `approach` is `pull`.',
                examples: ['https://example.com/video.mp4'],
              }),
            ),
            redirect_url: Type.Optional(
              Type.String({
                description:
                  "The app's redirect URL. Use this parameter when `approach` is `post`.",
                examples: ['https://example.com'],
              }),
            ),
            size: Type.Optional(
              Type.String({
                description: 'The size in bytes of the video to upload.',
                examples: ['13623861'],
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
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '404': {
          description: "The authenticated user doesn't own the video.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('embeddable')),
          filter_embeddable: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String({ examples: ['Stop motion'] })),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('alphabetical'),
              Type.Literal('comments'),
              Type.Literal('date'),
              Type.Literal('duration'),
              Type.Literal('likes'),
              Type.Literal('plays'),
            ]),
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
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
        },
        '404': {
          description: "The video doesn't appear in the user's Watch Later queue.",
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['private'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          video_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
