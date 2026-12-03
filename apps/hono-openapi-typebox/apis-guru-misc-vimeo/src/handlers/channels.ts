import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CategorySchema,
  ChannelSchema,
  CommentSchema,
  CreditSchema,
  ErrorSchema,
  LegacyErrorSchema,
  PictureSchema,
  TagSchema,
  TextTrackSchema,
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

export const channelsHandler = new Hono()
  .get(
    '/channels',
    describeRoute({
      operationId: 'get_channels',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ChannelSchema))),
            },
          },
          description: 'The channels were returned.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'The relevant sort has no search query.',
        },
      },
      summary: 'Get all channels',
      tags: ['Channels\\Essentials'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
          ),
          filter: Type.Optional(Type.Literal('featured')),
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
  .post(
    '/channels',
    describeRoute({
      description: 'This method creates a new channel.',
      operationId: 'create_channel',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(ChannelSchema)),
            },
          },
          description: 'The channel was created.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'A parameter is invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user can't create a channel.",
        },
      },
      security: [{ oauth2: ['create'] }],
      summary: 'Create a channel',
      tags: ['Channels\\Essentials'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description: 'The description of the channel.',
              examples: ['We really love videos, and these are the videos we really, really love.'],
            }),
          ),
          link: Type.Optional(
            Type.String({
              description:
                'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`.',
              examples: ['staffpicks'],
            }),
          ),
          name: Type.String({
            description: 'The name of the channel.',
            examples: ['Vimeo Staff Picks'],
          }),
          privacy: Type.Union(
            [Type.Literal('anybody'), Type.Literal('moderators'), Type.Literal('user')],
            { description: 'The privacy level of the channel.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id',
    describeRoute({
      operationId: 'get_channel',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(ChannelSchema)),
            },
          },
          description: 'The channel was returned.',
        },
      },
      summary: 'Get a specific channel',
      tags: ['Channels\\Essentials'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channel_id',
    describeRoute({
      operationId: 'delete_channel',
      responses: {
        '204': { description: 'The channel was deleted.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user doesn't own this channel.",
        },
      },
      security: [{ oauth2: ['delete'] }],
      summary: 'Delete a channel',
      tags: ['Channels\\Essentials'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:channel_id',
    describeRoute({
      description: 'This method edits the specified channel.',
      operationId: 'edit_channel',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(ChannelSchema)),
            },
          },
          description: 'The channel was edited.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'A parameter is invalid.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Edit a channel',
      tags: ['Channels\\Essentials'],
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description: 'The description of the channel.',
              examples: ['We really love videos, and these are the videos we really, really love.'],
            }),
          ),
          link: Type.Optional(
            Type.String({
              description:
                'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`. Submitting `""` for this field removes the link alias.',
              examples: ['staffpicks'],
            }),
          ),
          name: Type.Optional(
            Type.String({
              description: 'The name of the channel.',
              examples: ['Vimeo Staff Picks'],
            }),
          ),
          privacy: Type.Optional(
            Type.Union(
              [Type.Literal('anybody'), Type.Literal('moderators'), Type.Literal('users')],
              { description: 'The privacy level of the channel.' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/categories',
    describeRoute({
      description: 'This method gets all the categories in the specified channel.',
      operationId: 'get_channel_categories',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
          description: 'The categories were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such channel exists.',
        },
      },
      summary: 'Get all the categories in a channel',
      tags: ['Channels\\Categories'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channel_id/categories',
    describeRoute({
      description: 'This method adds multiple categories to the specified channel.',
      operationId: 'add_channel_categories',
      responses: {
        '204': { description: 'The categories were added.' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            '* Error code 2205: There was no request body, or the request body is malformed.\n* Error code 2204: You exceeded the maximum number of channel categories.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            "Error code 3200: The authenticated user can't add categories to the channel.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists.',
        },
      },
      summary: 'Add a list of categories to a channel',
      tags: ['Channels\\Categories'],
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channels: Type.Array(Type.String(), {
            description: 'The array of category URIs to add.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channel_id/categories/:category',
    describeRoute({
      description: 'This method adds a channel to a category.',
      operationId: 'categorize_channel',
      responses: {
        '204': { description: 'The channel was categorized.' },
        '400': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 2204: You exceeded the maximum number of channel categories.',
        },
        '401': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "Error code 3200: The authenticated user doesn't own the channel or isn't a channel moderator.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such channel or category exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Categorize a channel',
      tags: ['Channels\\Categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          category: Type.String({ examples: ['animation'] }),
          channel_id: Codec(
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
    '/channels/:channel_id/categories/:category',
    describeRoute({
      description: 'This method removes a single category from the specified channel.',
      operationId: 'delete_channel_category',
      responses: {
        '204': { description: 'The channel was removed.' },
        '401': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "Error code 3200: The authenticated user doesn't own the channel or isn't a channel moderator.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such channel or category exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a category from a channel',
      tags: ['Channels\\Categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          category: Type.String({ examples: ['animation'] }),
          channel_id: Codec(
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
    '/channels/:channel_id/moderators',
    describeRoute({
      operationId: 'get_channel_moderators',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The moderators were returned.',
        },
      },
      summary: 'Get all the moderators in a channel',
      tags: ['Channels\\Moderators'],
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
  .put(
    '/channels/:channel_id/moderators',
    describeRoute({
      operationId: 'add_channel_moderators',
      responses: {
        '200': { description: 'The moderators were added.' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 2908: The list contains more than 100 users.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The authenticated user doesn't own the channel, a user is already a moderator of the channel, or you tried to add a user that the authenticated user doesn't follow.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists, or no such user exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a list of channel moderators',
      tags: ['Channels\\Moderators'],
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_uri: Type.String({
            description: 'The URI of a user to add as a moderator.',
            examples: ['/users/152184'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channel_id/moderators',
    describeRoute({
      operationId: 'remove_channel_moderators',
      responses: {
        '204': {
          content: {
            'application/vnd.vimeo.user+json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: 'The moderators were removed.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "The authenticated user doesn't own the channel, the user isn't a moderator of the channel, or you tried to remove the owner of the channel.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such channel exists, or no such user exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a list of channel moderators',
      tags: ['Channels\\Moderators'],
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_uri: Type.String({
            description: 'The URI of a user to remove as a moderator.',
            examples: ['/users/152184'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:channel_id/moderators',
    describeRoute({
      operationId: 'replace_channel_moderators',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
          description: 'The moderators were replaced.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 2908: The list contains more than 100 users.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'The authenticated user owns this channel.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Replace the moderators of a channel',
      tags: ['Channels\\Moderators'],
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_uri: Type.String({
            description: 'The URI of the user to add as a moderator.',
            examples: ['/users/152184'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/moderators/:user_id',
    describeRoute({
      operationId: 'get_channel_moderator',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: 'The moderator was returned.',
        },
      },
      summary: 'Get a specific channel moderator',
      tags: ['Channels\\Moderators'],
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
    '/channels/:channel_id/moderators/:user_id',
    describeRoute({
      operationId: 'add_channel_moderator',
      responses: {
        '403': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "The authenticated user doesn't own the channel, a user is already a moderator of the channel, or you tried to add a user that the authenticated user doesn't follow.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such channel exists, or no such user exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a specific channel moderator',
      tags: ['Channels\\Moderators'],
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
    '/channels/:channel_id/moderators/:user_id',
    describeRoute({
      operationId: 'remove_channel_moderator',
      responses: {
        '204': { description: 'The moderator was removed.' },
        '403': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "The authenticated user doesn't own the channel, the user isn't a moderator of the channel, or you tried to remove the owner of the channel.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such channel exists, or no such user exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a specific channel moderator',
      tags: ['Channels\\Moderators'],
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
    '/channels/:channel_id/privacy/users',
    describeRoute({
      description:
        'This method gets all the users who have access to the specified private channel.',
      operationId: 'get_channel_privacy_users',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The users were returned.',
        },
        '401': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: "Error code 3200: The authenticated user doesn't own this channel.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: "Error code 2204: You can't add this user to a channel of this type.",
        },
      },
      summary: 'Get all the users who can view a private channel',
      tags: ['Channels\\Private channel members'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channel_id/privacy/users',
    describeRoute({
      description: 'This method gives multiple users access to the specified private channel.',
      operationId: 'set_channel_privacy_users',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The users can now view the private channel.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 2205: There was no request body, or the request body is malformed.\n* Error code 2900: At least one of the specified user accounts doesn't exist.",
        },
        '401': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: "Error code 3200: The authenticated user doesn't own this channel.",
        },
        '404': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "Error code 2204: You can't add one or more of these users to a channel of this type.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Permit a list of users to view a private channel',
      tags: ['Channels\\Private channel members'],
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          users: Type.Array(Type.String(), {
            description:
              'The array of either the user URIs or the user IDs to permit to view the private channel.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channel_id/privacy/users/:user_id',
    describeRoute({
      description: 'This method gives a single user access to the specified private channel.',
      operationId: 'set_channel_privacy_user',
      responses: {
        '200': { description: 'The user can now view the private channel.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Error code 3200: The authenticated user doesn't own this channel.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Error code 2204: You can't add this user to a channel of this type.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Permit a specific user to view a private channel',
      tags: ['Channels\\Private channel members'],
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
    '/channels/:channel_id/privacy/users/:user_id',
    describeRoute({
      description:
        'This method prevents a single user from being able to access the specified private channel.',
      operationId: 'delete_channel_privacy_user',
      responses: {
        '204': { description: 'The user can no longer view the private channel.' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Error code 3200: The authenticated user doesn't own this channel.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: "Error code 2204: You can't add this user to a channel of this type.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Restrict a user from viewing a private channel',
      tags: ['Channels\\Private channel members'],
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
    '/channels/:channel_id/tags',
    describeRoute({
      description: 'This method gets all the tags that have been added to the specified channel.',
      operationId: 'get_channel_tags',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
            },
          },
          description: 'The tags were returned.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such channel exists.',
        },
      },
      summary: 'Get all the tags that have been added to a channel',
      tags: ['Channels\\Tags'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channel_id/tags',
    describeRoute({
      description: 'This method adds multiple tags to the specified channel.',
      operationId: 'add_tags_to_channel',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
            },
          },
          description: 'The tags were added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            '* No such channel exists, or a parameter is invalid.\n* Error code 2501: You tried to add more than 20 tags to the channel.\n* Error code 2205: There was no request body, or the request body is malformed.',
        },
        '401': {
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: "Error code 3200: The authenticated user can't add tags to this channel.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a list of tags to a channel',
      tags: ['Channels\\Tags'],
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tag: Type.Array(Type.String(), { description: 'An array of tags to assign.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/tags/:word',
    describeRoute({
      description:
        'This method determines whether a specific tag has been added to the channel in question.',
      operationId: 'check_if_channel_has_tag',
      responses: {
        '204': { description: 'The tag has been added to the channel.' },
        '400': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such tag exists.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: "Error code 5000: The tag exists, but the channel isn't tagged by it.",
        },
      },
      summary: 'Check if a tag has been added to a channel',
      tags: ['Channels\\Tags'],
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
          word: Type.String({ examples: ['awesome'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channel_id/tags/:word',
    describeRoute({
      description: 'This method adds a single tag to the specified channel.',
      operationId: 'add_channel_tag',
      responses: {
        '204': { description: 'The tag was added.' },
        '400': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            '* The tag is invalid, or a parameter is invalid.\n* Error code 2501: The channel has already reached its maximum number of 20 tags.',
        },
        '401': {
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: "Error code 3200: The authenticated user can't add tags to this channel.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a specific tag to a channel',
      tags: ['Channels\\Tags'],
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
          word: Type.String({ examples: ['awesome'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channel_id/tags/:word',
    describeRoute({
      description: 'This method removes a single tag from the specified channel.',
      operationId: 'delete_tag_from_channel',
      responses: {
        '204': { description: 'The tag was removed.' },
        '400': {
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'The tag is invalid, or a parameter is invalid.',
        },
        '401': {
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            "Error code 3200: The authenticated user can't remove tags from this channel.",
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a tag from a channel',
      tags: ['Channels\\Tags'],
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
          word: Type.String({ examples: ['awesome'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/users',
    describeRoute({
      operationId: 'get_channel_subscribers',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The followers were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such channel exists.',
        },
      },
      summary: 'Get all the followers of a channel',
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
          filter: Type.Literal('moderators'),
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
    '/channels/:channel_id/videos',
    describeRoute({
      operationId: 'get_channel_videos',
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
            'No videos have been added to this channel since the given `If-Modified-Since` header.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'The **sort** field is `default`, but the **direction** field has a value.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such channel exists.',
        },
      },
      summary: 'Get all the videos in a channel',
      tags: ['Channels\\Videos'],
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
              Type.Literal('added'),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channel_id/videos',
    describeRoute({
      operationId: 'add_videos_to_channel',
      responses: {
        '200': { description: 'The videos were added.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The authenticated user isn't a moderator of the channel, or the video can't be added to the channel.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists, or no such user exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a list of videos to a channel',
      tags: ['Channels\\Videos'],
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          video_uri: Type.String({
            description: 'The URI of a video to add.',
            examples: ['/videos/258684937'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channel_id/videos',
    describeRoute({
      operationId: 'remove_videos_from_channel',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VideoSchema)) } },
          description: 'The videos were removed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The authenticated user isn't a moderator of this channel, or you can't remove this video from the channel.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists, or no such user exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a list of videos from a channel',
      tags: ['Channels\\Videos'],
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
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          video_uri: Type.String({
            description: 'The URI of a video to remove.',
            examples: ['/videos/258684937'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/videos/:video_id',
    describeRoute({
      description:
        'This method returns a specific video in a channel. You can use it to determine whether the video is in the channel.',
      operationId: 'get_channel_video',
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
          description: 'No such channel exists.',
        },
      },
      summary: 'Get a specific video in a channel',
      tags: ['Channels\\Videos'],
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
    '/channels/:channel_id/videos/:video_id',
    describeRoute({
      operationId: 'add_video_to_channel',
      responses: {
        '204': { description: 'The video was added.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description:
            "The video can't be added to channels, or the authenticated user isn't the moderator of this channel.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists, or no such video exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Add a specific video to a channel',
      tags: ['Channels\\Videos'],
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
    '/channels/:channel_id/videos/:video_id',
    describeRoute({
      operationId: 'delete_video_from_channel',
      responses: {
        '204': { description: 'The video was removed.' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: "The authenticated user isn't a moderator of this channel.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
          description: 'No such channel exists, or no such video exists.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Remove a specific video from a channel',
      tags: ['Channels\\Videos'],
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
    '/channels/:channel_id/videos/:video_id/comments',
    describeRoute({
      operationId: 'get_comments_alt1',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CommentSchema))),
            },
          },
          description: 'The comments were returned.',
        },
      },
      summary: 'Get all the comments on a video',
      tags: ['Videos\\Comments'],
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/videos/:video_id/comments',
    describeRoute({
      operationId: 'create_comment_alt1',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(CommentSchema)),
            },
          },
          description: 'The comment was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 2207: The comment text is missing.',
        },
        '401': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 8003: The user credentials are invalid.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
          description:
            "* Error code 3413: Comments are disabled for this video.\n* Error code 3411: The authenticated user is unverified.\n* Error code 3412: The authenticated user can't comment.\n* Error code 3301: The comment was flagged as spam.",
        },
      },
      security: [{ oauth2: ['interact'] }],
      summary: 'Add a comment to a video',
      tags: ['Videos\\Comments'],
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
          text: Type.String({
            description: 'The text of the comment.',
            examples: ['I love this!'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/videos/:video_id/credits',
    describeRoute({
      operationId: 'get_video_credits_alt1',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CreditSchema))),
            },
          },
          description: 'The users were returned.',
        },
      },
      summary: 'Get all the credited users in a video',
      tags: ['Videos\\Credits'],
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
  .post(
    '/channels/:channel_id/videos/:video_id/credits',
    describeRoute({
      operationId: 'add_video_credit_alt1',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(CreditSchema)),
            },
          },
          description: 'The credit was added.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            '* The credit was added.\n* A parameter is invalid.\n* The authenticated user has an unverified email address.\n* There is a user block between the video owner and the person receiving credit.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The authenticated user doesn't own the video.",
        },
      },
      summary: 'Credit a user in a video',
      tags: ['Videos\\Credits'],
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
          email: Type.String({
            description: 'The email address of the credited person.',
            examples: ['user@example.com'],
          }),
          name: Type.String({
            description: 'The name of the credited person.',
            examples: ['Sam Doe'],
          }),
          role: Type.String({
            description: 'The role of the credited person.',
            examples: ['Producer'],
          }),
          user_uri: Type.String({
            description: 'The URI of the Vimeo user who should be given credit in this video.',
            examples: ['/users/152184'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/videos/:video_id/likes',
    describeRoute({
      operationId: 'get_video_likes_alt1',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The users were returned.',
        },
      },
      summary: 'Get all the users who have liked a video',
      tags: ['Likes\\Essentials'],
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
          sort: Type.Optional(Type.Union([Type.Literal('alphabetical'), Type.Literal('date')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/videos/:video_id/pictures',
    describeRoute({
      operationId: 'get_video_thumbnails_alt1',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PictureSchema))),
            },
          },
          description: 'The thumbnails were returned.',
        },
      },
      summary: 'Get all the thumbnails of a video',
      tags: ['Videos\\Thumbnails'],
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
    '/channels/:channel_id/videos/:video_id/pictures',
    describeRoute({
      operationId: 'create_video_thumbnail_alt1',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.picture+json': {
              schema: resolver(toStandardSchemaV1(PictureSchema)),
            },
          },
          description: 'The thumbnail was created.',
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a video thumbnail',
      tags: ['Videos\\Thumbnails'],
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
          active: Type.Optional(
            Type.Boolean({
              description:
                'Whether the image created by the `time` field should be the default thumbnail for the video.',
              examples: ['true'],
            }),
          ),
          time: Type.Optional(
            Type.Number({
              description: 'Creates an image of the video from the given time offset.',
              examples: [300],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/videos/:video_id/privacy/users',
    describeRoute({
      operationId: 'get_video_privacy_users_alt1',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The users were returned.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No users can view the private video.',
        },
      },
      summary: "Get all the users who can view a user's private videos by default",
      tags: ['Videos\\Viewing Privacy'],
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
  .put(
    '/channels/:channel_id/videos/:video_id/privacy/users',
    describeRoute({
      description:
        'The body of this request should follow our\n[batch request format](https://developer.vimeo.com/api/common-formats#batch-requests). Each object must contain\na single `URI` field, and the value of this field must be the URI of the user who can view this video.',
      operationId: 'add_video_privacy_users_alt1',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
          description: 'The users can now view the private video.',
        },
      },
      security: [{ oauth2: ['edit'] }],
      summary: 'Permit a list of users to view a private video',
      tags: ['Videos\\Viewing Privacy'],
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
    '/channels/:channel_id/videos/:video_id/texttracks',
    describeRoute({
      operationId: 'get_text_tracks_alt1',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TextTrackSchema))),
            },
          },
          description: 'The text tracks were returned.',
        },
        '404': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: 'No such video exists.',
        },
      },
      summary: 'Get all the text tracks of a video',
      tags: ['Videos\\Text Tracks'],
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
    '/channels/:channel_id/videos/:video_id/texttracks',
    describeRoute({
      description:
        'For additional information, see our [text track upload guide](https://developer.vimeo.com/api/upload/texttracks).',
      operationId: 'create_text_track_alt1',
      responses: {
        '201': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(TextTrackSchema)),
            },
          },
          description: 'The text track was added.',
        },
        '403': {
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description:
            "* The authenticated user can't edit the text track.\n* Error code 2204: The request contains errors.",
        },
      },
      security: [{ oauth2: ['upload'] }],
      summary: 'Add a text track to a video',
      tags: ['Videos\\Text Tracks'],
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
          active: Type.Optional(
            Type.Boolean({
              description:
                'Active text tracks appear in the player and are visible to other users. Only one text track per language can be active.',
              examples: ['true'],
            }),
          ),
          language: Type.String({
            description:
              'The language of the text track. For a complete list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
            examples: ['en-US'],
          }),
          name: Type.String({
            description: 'The name of the text track.',
            examples: ['Commentary'],
          }),
          type: Type.Union(
            [
              Type.Literal('captions'),
              Type.Literal('chapters'),
              Type.Literal('descriptions'),
              Type.Literal('metadata'),
              Type.Literal('subtitles'),
            ],
            { description: 'The type of the text track.' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
