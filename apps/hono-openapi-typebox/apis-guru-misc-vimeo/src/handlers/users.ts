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
      operationId: 'search_users',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The search results were returned.',
        },
        '500': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'There was an internal search error.',
        },
        '503': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'get_user',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: 'The user was returned.',
        },
      },
      summary: 'Get a user',
      tags: ['Users\\Essentials'],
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
      operationId: 'edit_user',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: 'The user was edited.',
        },
      },
      summary: 'Edit a user',
      tags: ['Users\\Essentials'],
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
                'A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint. You must provide a comma-separated list if you are using a query string or an array if you are using JSON.',
            }),
          ),
          link: Type.Optional(
            Type.String({ description: "The user's custom Vimeo URL slug.", examples: ['staff'] }),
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
                'The default password for all future videos that this user uploads. To use this field, the `videos.privacy.view` field must be `password`.',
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
                        'Whether a user can add the video to an album, channel, or group. This value becomes the default add setting for all future videos uploaded by the user.',
                      examples: ['true'],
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
                      examples: ['true'],
                    }),
                  ),
                  embed: Type.Optional(
                    Type.Union(
                      [Type.Literal('private'), Type.Literal('public'), Type.Literal('whitelist')],
                      {
                        description:
                          'The privacy for embed videos. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for adding and removing domains.',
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
      operationId: 'get_albums',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AlbumSchema))) },
          },
          description: 'The albums were returned.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'A parameter is invalid.',
        },
      },
      summary: 'Get all the albums that belong to a user',
      tags: ['Albums\\Essentials'],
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
      operationId: 'create_album',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(AlbumSchema)),
            },
          },
          description: 'The album was created.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'A parameter is invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
              examples: ['true'],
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
              examples: ['true'],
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
      operationId: 'get_album',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(AlbumSchema)),
            },
          },
          description: 'The album was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'delete_album',
      responses: {
        '204': { description: 'The album was deleted.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't delete the album.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'edit_album',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(AlbumSchema)),
            },
          },
          description: 'The album was edited.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'A parameter is invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "The authenticated user doesn't own the album, the supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.album+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
              examples: ['true'],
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
              examples: ['true'],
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
              examples: ['true'],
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
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
          description: 'The custom uploaded thumbnails were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'create_album_custom_thumb',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom thumbnail was added to the album.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'get_album_custom_thumbnail',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom thumbnail was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't view this custom thumbnail.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      description: 'This method removes a custom uploaded thumbnail from the specified album.',
      operationId: 'delete_album_custom_thumbnail',
      responses: {
        '204': { description: 'The custom thumbnail was removed.' },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'replace_album_custom_thumb',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom thumbnail was replaced.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
              examples: ['true'],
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
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
          description: 'The custom logos were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'create_album_logo',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The logo was added to the album.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'get_album_logo',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom logo was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't view this custom logo.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      description: 'This method removes a custom logo from the specified album.',
      operationId: 'delete_album_logo',
      responses: {
        '204': { description: 'The custom logo was removed.' },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'replace_album_logo',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom logo was replaced.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't modify this album.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
              examples: ['true'],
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
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
            },
          },
          description: 'The videos were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      description:
        'This method replaces all the existing videos in an album with one or more videos.',
      operationId: 'replace_videos_in_album',
      responses: {
        '201': { description: 'The videos were added.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user can't add videos to albums.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      description:
        'This method gets a single video from an album. You can use this method to determine whether the album contains the specified video.',
      operationId: 'get_album_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The video was returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'add_video_to_album',
      responses: {
        '204': { description: 'The video was added.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'remove_video_from_album',
      responses: {
        '204': { description: 'The video was removed.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The supplied token doesn't have the proper scopes, or the authenticated user can't edit the album.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'set_video_as_album_thumbnail',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AlbumSchema)) } },
          description: 'The album was updated with a new thumbnail.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Error code 3429: The authenticated user can't edit the album.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 5000: No such album, or user, or video exists.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 4016: Unexpected error while setting thumbnail.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Set a video as the album thumbnail',
      tags: ['Albums\\Album videos'],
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
      operationId: 'get_appearances',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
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
      operationId: 'get_category_subscriptions',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
          description: 'The categories were returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      operationId: 'check_if_user_subscribed_to_category',
      responses: { '204': { description: 'The user is following the category.' } },
      security: [{ oauth2: ['private'] }],
      summary: 'Check if a user follows a category',
      tags: ['Categories\\Subscriptions'],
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
      operationId: 'subscribe_to_category',
      responses: { '204': { description: 'The user was subscribed.' } },
      security: [{ oauth2: ['interact'] }],
      summary: 'Subscribe a user to a single category',
      tags: ['Categories\\Subscriptions'],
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
      operationId: 'unsubscribe_from_category',
      responses: { '204': { description: 'The user was unsubscribed.' } },
      security: [{ oauth2: ['interact'] }],
      summary: 'Unsubscribe a user from a category',
      tags: ['Categories\\Subscriptions'],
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
      operationId: 'get_channel_subscriptions',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChannelSchema))),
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
      operationId: 'check_if_user_subscribed_to_channel',
      responses: {
        '204': { description: 'The user follows the channel.' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists.',
        },
      },
      summary: 'Check if a user follows a channel',
      tags: ['Channels\\Subscriptions and subscribers'],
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
      operationId: 'subscribe_to_channel',
      responses: {
        '204': { description: 'The user is now a follower of the channel.' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'unsubscribe_from_channel',
      responses: {
        '204': { description: 'The user is no longer a follower of the channel.' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'get_custom_logos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
          description: 'The custom logos were returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'create_custom_logo',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom logo was created.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'get_custom_logo',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The custom logo was returned.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'get_feed',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.activity+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Activity31Schema))),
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
      operationId: 'get_followers',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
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
      operationId: 'get_user_following',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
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
      operationId: 'follow_users',
      responses: {
        '204': { description: 'The users were followed.' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            "* Error code 2205: The request body is empty.\n* Error code 2205: The `users` array is invalid.\n* Error code 2205: The list of users doesn't contain URIs.\n* Error code 2900: A user in the list doesn't exist.\n* Error code 2901: The list contains more than 100 users.",
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user access token is invalid.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Error code 3417: The current user can't follow other users.",
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            'Error code 9006: The current user is rate-limited from following other users.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 4005: An unexpected error occurred.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Follow a list of users',
      tags: ['Users\\Follows'],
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
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The user in question doesn't follow the authenticated user.",
        },
      },
      summary: 'Check if a user is following another user',
      tags: ['Users\\Follows'],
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
      operationId: 'follow_user',
      responses: {
        '204': { description: 'The user was followed.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'unfollow_user',
      responses: { '204': { description: 'The user was unfollowed.' } },
      security: [{ oauth2: ['interact'] }],
      summary: 'Unfollow a user',
      tags: ['Users\\Follows'],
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
      operationId: 'get_user_groups',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.group+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GroupSchema))),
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
      operationId: 'check_if_user_joined_group',
      responses: {
        '204': { description: 'The user has joined the group.' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'join_group',
      responses: {
        '204': { description: 'The user joined the group.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'leave_group',
      responses: {
        '204': { description: 'The user left the group.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'get_likes',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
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
      operationId: 'check_if_user_liked_video',
      responses: {
        '204': { description: 'The user has liked the video.' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The user hasn't liked the video.",
        },
      },
      summary: 'Check if a user has liked a video',
      tags: ['Likes\\Essentials'],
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
      operationId: 'like_video',
      responses: {
        '204': { description: 'The video was liked.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'The authenticated user owns the video.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'unlike_video',
      responses: {
        '204': { description: 'The video was unliked.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'get_user_vods',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OnDemandPageSchema))),
            },
          },
          description: 'The On Demand pages were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'create_vod',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OnDemandPageSchema)) },
          },
          description: 'The On Demand page was created.',
        },
      },
      summary: 'Create an On Demand page',
      tags: ['On Demand\\Essentials'],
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
                  examples: ['true'],
                }),
              ),
              download: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether people who buy the video can download it. To use this field, `type` must be `film`.',
                  examples: ['true'],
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
                      examples: ['true'],
                    }),
                  ),
                  download: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether people who buy the episode can download it. To use this field, `type` must be `series`.',
                      examples: ['true'],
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
                      examples: ['true'],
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
                  examples: ['true'],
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
                      examples: ['true'],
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
      operationId: 'check_if_vod_was_purchased',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(OnDemandPageSchema)),
            },
          },
          description: 'You have purchased the On Demand page.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The requested user isn't the same as the authenticated user.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.ondemand.page+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'get_pictures',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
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
      operationId: 'create_picture',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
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
      operationId: 'get_picture',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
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
      operationId: 'delete_picture',
      responses: { '204': { description: 'The picture was deleted.' } },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a user picture',
      tags: ['Users\\Pictures'],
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
      operationId: 'edit_picture',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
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
              description: "Whether the picture is the user's active portrait.",
              examples: ['true'],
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
              schema: resolver(toStandardSchemaV1(Type.Array(PortfolioSchema))),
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
      operationId: 'get_portfolio',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.portfolio+json': {
              schema: resolver(toStandardSchemaV1(PortfolioSchema)),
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
      operationId: 'get_portfolio_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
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
      operationId: 'get_portfolio_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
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
      operationId: 'add_video_to_portfolio',
      responses: {
        '204': { description: 'The video was added.' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'delete_video_from_portfolio',
      responses: {
        '204': { description: 'The video was deleted.' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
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
      operationId: 'get_embed_presets',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PresetsSchema))),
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
      operationId: 'get_embed_preset',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(toStandardSchemaV1(PresetsSchema)),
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
      operationId: 'edit_embed_preset',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(toStandardSchemaV1(PresetsSchema)),
            },
          },
          description: 'The embed preset was edited.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'The outro type is invalid.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.preset+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'get_embed_preset_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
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
      description: 'This method gets all the projects that belong to the specified user.',
      operationId: 'get_projects',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ProjectSchema))) },
          },
          description: 'The projects were returned.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user credentials are invalid.',
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: 'Get all the projects that belong to a user',
      tags: ['Projects\\Essentials'],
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
      description: 'This method creates a new project for the specified user.',
      operationId: 'create_project',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
          description: 'The project was created.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            '* Error code 2205: The input is empty.\n* Error code 2204: The input is invalid.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Error code 3200: The authenticated user can't create projects.",
        },
      },
      security: [{ oauth2: ['create'] }],
      summary: 'Create a project',
      tags: ['Projects\\Essentials'],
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
      description: 'This method gets a single project that belongs to the specified user.',
      operationId: 'get_project',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
          description: 'The project was returned.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: 'Get a specific project',
      tags: ['Projects\\Essentials'],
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
      description: 'This method deletes a project and optionally also the videos that it contains.',
      operationId: 'delete_project',
      responses: {
        '204': { description: 'The project was deleted.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Error code 3200: The authenticated user can't delete the project.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a project',
      tags: ['Projects\\Essentials'],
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
      description: 'This method edits an existing project.',
      operationId: 'edit_project',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
          description: 'The project was edited.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            '* Error code 2204: The input is invalid.\n* Error code 2205: The input is empty.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Error code 3200: The authenticated user can't edit the project.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a project',
      tags: ['Projects\\Essentials'],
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
      description: 'This method gets all the videos that belong to the specified project.',
      operationId: 'get_project_videos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))) },
          },
          description: 'The videos were returned.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['private'] }],
      summary: 'Get all the videos in a project',
      tags: ['Projects\\Videos'],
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
      description: 'This method adds multiple videos to the specified project.',
      operationId: 'add_videos_to_project',
      responses: {
        '204': { description: 'The videos were added.' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 2204: The input is invalid.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 5000: No such project or video exists.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Add a list of videos to a project',
      tags: ['Projects\\Videos'],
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
      description: 'This method removed multiple videos from the specified project.',
      operationId: 'remove_videos_from_project',
      responses: {
        '204': { description: 'The videos were removed.' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 2204: The input is invalid.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 5000: No such project exists.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Remove a list of videos from a project',
      tags: ['Projects\\Videos'],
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
      description: 'This method adds a single video to the specified project.',
      operationId: 'add_video_to_project',
      responses: {
        '204': { description: 'The video was added.' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 5000: No such user, project, or video exists.',
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Add a specific video to a project',
      tags: ['Projects\\Videos'],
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
      description: 'This method removes a single video from the specified project.',
      operationId: 'remove_video_from_project',
      responses: {
        '204': { description: 'The video was removed.' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 2204: The input is invalid.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8000: The user credentials are invalid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 5000: No such video exists in the project.',
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Remove a specific video from a project',
      tags: ['Projects\\Videos'],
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
    '/users/:user_id/uploads/:upload',
    describeRoute({
      operationId: 'get_upload_attempt',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.uploadattempt+json': {
              schema: resolver(toStandardSchemaV1(UploadAttemptSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          upload: Codec(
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
    '/users/:user_id/uploads/:upload',
    describeRoute({
      operationId: 'complete_streaming_upload',
      responses: {
        '201': { description: 'The streaming upload is complete.' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 2502: The format of the video file is invalid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            "* Error code 5006: The video file doesn't exist.\n* Error code 5007: The signature doesn't exist.\n* Error code 8400: The signature is invalid.",
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
      toStandardSchemaV1(
        Type.Object({
          upload: Codec(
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
      operationId: 'get_videos',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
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
      description:
        'Begin the video upload process. For more information, see our [upload documentation](https://developer.vimeo.com/api/upload/videos).',
      operationId: 'upload_video',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The upload procedure has begun.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 2205: The body of the request isn't formatted properly.\n* Error code 2204: The request contains invalid parameters.\n* Error code 2204: The request contains invalid body parameters.\n* Error code 2230: The upload type is invalid.\n* Error code 3116: If a `type` payload parameter was supplied instead of `upload.approach`.",
        },
        '401': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 8002: No user is associated with the authentication token.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 4102: The user's allotted quota has been reached.\n* Error code 4101: The user's maximum disk space has been reached.",
        },
        '500': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
                'A list of values describing the content in this video. Find the full list in the [/contentratings](https://developer.vimeo.com/api/endpoints/videos#GET/contentratings) endpoint.',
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
                      description: 'Show or hide the Embed button.',
                      examples: ['true'],
                    }),
                  ),
                  fullscreen: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Fullscreen button.',
                      examples: ['true'],
                    }),
                  ),
                  hd: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the HD button.',
                      examples: ['true'],
                    }),
                  ),
                  like: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Like button.',
                      examples: ['true'],
                    }),
                  ),
                  scaling: Type.Optional(
                    Type.Boolean({
                      description:
                        'Show or hide the Scaling button (shown only in Fullscreen mode).',
                      examples: ['true'],
                    }),
                  ),
                  share: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Share button.',
                      examples: ['true'],
                    }),
                  ),
                  watchlater: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Watch Later button.',
                      examples: ['true'],
                    }),
                  ),
                }),
              ),
              color: Type.Optional(
                Type.String({
                  description: 'The main color of the embed player.',
                  examples: ['#1ab7ea'],
                }),
              ),
              logos: Type.Optional(
                Type.Object({
                  custom: Type.Optional(
                    Type.Object({
                      active: Type.Optional(
                        Type.Boolean({
                          description: 'Show or hide your custom logo.',
                          examples: ['true'],
                        }),
                      ),
                      link: Type.Optional(
                        Type.String({
                          description: 'The URL that loads when the user clicks your custom logo.',
                          examples: ['https://example.com'],
                        }),
                      ),
                      sticky: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether always to show the custom logo or to hide it after time with the rest of the UI.',
                          examples: ['true'],
                        }),
                      ),
                    }),
                  ),
                  vimeo: Type.Optional(
                    Type.Boolean({
                      description: 'Show or hide the Vimeo logo.',
                      examples: ['true'],
                    }),
                  ),
                }),
              ),
              playbar: Type.Optional(
                Type.Boolean({ description: 'Show or hide the playbar.', examples: ['true'] }),
              ),
              title: Type.Optional(
                Type.Object({
                  name: Type.Optional(
                    Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                      description:
                        'Show or hide the video title, or enable the user to determine whether the video title appears.',
                    }),
                  ),
                  owner: Type.Optional(
                    Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                      description:
                        'Show or hide the owner information, or enable the user to determine whether the owner information appears.',
                    }),
                  ),
                  portrait: Type.Optional(
                    Type.Union([Type.Literal('hide'), Type.Literal('show'), Type.Literal('user')], {
                      description:
                        'Show or hide the owner portrait, or enable the user to determine whether the owner portrait appears.',
                    }),
                  ),
                }),
              ),
              volume: Type.Optional(
                Type.Boolean({
                  description: 'Show or hide the volume selector.',
                  examples: ['true'],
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
              { description: 'The Creative Commons license.' },
            ),
          ),
          locale: Type.Optional(
            Type.String({
              description:
                "The video's default language. For a full list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.",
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
                'The password. When you set `privacy.view` to `password`, you must provide the password as an additional parameter.',
              examples: ['hunter1'],
            }),
          ),
          privacy: Type.Optional(
            Type.Object({
              add: Type.Optional(
                Type.Boolean({
                  description: 'Whether a user can add the video to an album, channel, or group.',
                  examples: ['true'],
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
                    'Whether a user can download the video. Not available to users with a Basic membership',
                  examples: ['true'],
                }),
              ),
              embed: Type.Optional(
                Type.Union(
                  [Type.Literal('private'), Type.Literal('public'), Type.Literal('whitelist')],
                  {
                    description:
                      "The video's embed settings. The `whitelist` value enables you to define all valid embed domains. See our [documentation](https://developer.vimeo.com/api/endpoints/videos#/{video_id}/privacy/domains) for details on adding and removing domains.",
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
                      "The video's privacy setting. When privacy is `users`, `application/json` is the only valid content type. Basic users can't set privacy to `unlisted`.",
                  },
                ),
              ),
            }),
          ),
          ratings: Type.Optional(
            Type.Object({
              mpaa: Type.Optional(
                Type.Object({
                  reason: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('at'),
                        Type.Literal('bn'),
                        Type.Literal('n'),
                        Type.Literal('sl'),
                        Type.Literal('ss'),
                        Type.Literal('v'),
                      ],
                      {
                        description:
                          "The reason for the video's MPAA rating.\n\nOption descriptions:\n * `at` - Adult themes\n * `bn` - Brief nudity\n * `n` - Nudity\n * `sl` - Strong language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                      },
                    ),
                  ),
                }),
              ),
              tv: Type.Optional(
                Type.Object({
                  reason: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('d'),
                        Type.Literal('fv'),
                        Type.Literal('l'),
                        Type.Literal('ss'),
                        Type.Literal('v'),
                      ],
                      {
                        description:
                          "The reason for the video's TV rating.\n\nOption descriptions:\n * `d` - Suggestive dialogue\n * `fv` - Fantasy violence\n * `l` - Language\n * `ss` - Sexual situations\n * `v` - Violence\n",
                      },
                    ),
                  ),
                }),
              ),
            }),
          ),
          review_page: Type.Optional(
            Type.Object({
              active: Type.Optional(
                Type.Boolean({
                  description: 'Enable or disable video review.',
                  examples: ['true'],
                }),
              ),
            }),
          ),
          spatial: Type.Optional(
            Type.Object({
              director_timeline: Type.Optional(
                Type.Array(
                  Type.Object({
                    pitch: Type.Number({
                      description: 'The timeline pitch. This value must be between -90 and 90.',
                      examples: [70],
                    }),
                    roll: Type.Optional(Type.Number({ description: 'The timeline roll.' })),
                    time_code: Type.Number({
                      description: 'The 360 director timeline time code.',
                      examples: [5],
                    }),
                    yaw: Type.Number({
                      description: 'The timeline yaw. This value must be between 0 and 360.',
                      examples: [125],
                    }),
                  }),
                  { description: 'The 360 director timeline.' },
                ),
              ),
              field_of_view: Type.Optional(
                Type.Number({
                  description: 'The 360 field of view: default 50, minimum 30, maximum 90.',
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
      operationId: 'check_if_user_owns_video',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
          description: 'The user owns the video.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'get_watch_later_queue',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VideoSchema))),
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
      operationId: 'check_watch_later_queue',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(VideoSchema)),
            },
          },
          description: "The video appears in the user's Watch Later queue.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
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
      operationId: 'add_video_to_watch_later',
      responses: { '204': { description: 'The video was added.' } },
      security: [{ oauth2: ['interact'] }],
      summary: "Add a video to a user's Watch Later queue",
      tags: ['Watch Later Queue\\Essentials'],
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
      operationId: 'delete_video_from_watch_later',
      responses: { '204': { description: 'The video was deleted.' } },
      security: [{ oauth2: ['interact'] }],
      summary: "Remove a video from a user's Watch Later queue",
      tags: ['Watch Later Queue\\Essentials'],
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
