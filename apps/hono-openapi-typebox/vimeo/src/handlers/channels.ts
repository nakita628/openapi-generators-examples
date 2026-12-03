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
      summary: 'Get all channels',
      description: 'This method gets all existing channels.',
      operationId: 'get_channels',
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
        '400': {
          description: 'The relevant sort has no search query.',
          content: {
            'application/vnd.vimeo.channel+json': {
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
      summary: 'Create a channel',
      description: 'This method creates a new channel.',
      operationId: 'create_channel',
      tags: ['Channels\\Essentials'],
      responses: {
        '200': {
          description: 'The channel was created.',
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(ChannelSchema)),
            },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user can't create a channel.",
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['create'] }],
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
      summary: 'Get a specific channel',
      description: 'This method gets a single channel.',
      operationId: 'get_channel',
      tags: ['Channels\\Essentials'],
      responses: {
        '200': {
          description: 'The channel was returned.',
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(ChannelSchema)),
            },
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:channel_id',
    describeRoute({
      summary: 'Delete a channel',
      description: 'This method deletes the specified channel.',
      operationId: 'delete_channel',
      tags: ['Channels\\Essentials'],
      responses: {
        '204': { description: 'The channel was deleted.' },
        '403': {
          description: "The authenticated user doesn't own this channel.",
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
      summary: 'Edit a channel',
      description: 'This method edits the specified channel.',
      operationId: 'edit_channel',
      tags: ['Channels\\Essentials'],
      responses: {
        '200': {
          description: 'The channel was edited.',
          content: {
            'application/vnd.vimeo.channel+json': {
              schema: resolver(toStandardSchemaV1(ChannelSchema)),
            },
          },
        },
        '400': {
          description: 'A parameter is invalid.',
          content: {
            'application/vnd.vimeo.channel+json': {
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
      summary: 'Get all the categories in a channel',
      description: 'This method gets all the categories in the specified channel.',
      operationId: 'get_channel_categories',
      tags: ['Channels\\Categories'],
      responses: {
        '200': {
          description: 'The categories were returned.',
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
        },
        '404': {
          description: 'No such channel exists.',
          content: {
            'application/vnd.vimeo.category+json': {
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
      summary: 'Add a list of categories to a channel',
      description: 'This method adds multiple categories to the specified channel.',
      operationId: 'add_channel_categories',
      tags: ['Channels\\Categories'],
      responses: {
        '204': { description: 'The categories were added.' },
        '400': {
          description:
            '* Error code 2205: There was no request body, or the request body is malformed.\n* Error code 2204: You exceeded the maximum number of channel categories.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description:
            "Error code 3200: The authenticated user can't add categories to the channel.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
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
      summary: 'Categorize a channel',
      description: 'This method adds a channel to a category.',
      operationId: 'categorize_channel',
      tags: ['Channels\\Categories'],
      responses: {
        '204': { description: 'The channel was categorized.' },
        '400': {
          description: 'Error code 2204: You exceeded the maximum number of channel categories.',
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            "Error code 3200: The authenticated user doesn't own the channel or isn't a channel moderator.",
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such channel or category exists.',
          content: {
            'application/vnd.vimeo.category+json': {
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
      summary: 'Remove a category from a channel',
      description: 'This method removes a single category from the specified channel.',
      operationId: 'delete_channel_category',
      tags: ['Channels\\Categories'],
      responses: {
        '204': { description: 'The channel was removed.' },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            "Error code 3200: The authenticated user doesn't own the channel or isn't a channel moderator.",
          content: {
            'application/vnd.vimeo.category+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such channel or category exists.',
          content: {
            'application/vnd.vimeo.category+json': {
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
      summary: 'Get all the moderators in a channel',
      description: 'This method gets all the moderators of the specified channel.',
      operationId: 'get_channel_moderators',
      tags: ['Channels\\Moderators'],
      responses: {
        '200': {
          description: 'The moderators were returned.',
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
      summary: 'Add a list of channel moderators',
      description:
        'This method adds multiple users as moderators to the specified channel. The authenticated user must be a follower to add them as a moderator.',
      operationId: 'add_channel_moderators',
      tags: ['Channels\\Moderators'],
      responses: {
        '200': { description: 'The moderators were added.' },
        '400': {
          description: 'Error code 2908: The list contains more than 100 users.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description:
            "The authenticated user doesn't own the channel, a user is already a moderator of the channel, or you tried to add a user that the authenticated user doesn't follow.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such channel exists, or no such user exists.',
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
      summary: 'Remove a list of channel moderators',
      description: 'This method removes multiple moderators from the specified channel.',
      operationId: 'remove_channel_moderators',
      tags: ['Channels\\Moderators'],
      responses: {
        '204': {
          description: 'The moderators were removed.',
          content: {
            'application/vnd.vimeo.user+json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
        },
        '403': {
          description:
            "The authenticated user doesn't own the channel, the user isn't a moderator of the channel, or you tried to remove the owner of the channel.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such channel exists, or no such user exists.',
          content: {
            'application/vnd.vimeo.user+json': {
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
      summary: 'Replace the moderators of a channel',
      description:
        'This method replaces the current list of channel moderators with a new list. The authenticated user must be a follower of each to add them as moderator.',
      operationId: 'replace_channel_moderators',
      tags: ['Channels\\Moderators'],
      responses: {
        '200': {
          description: 'The moderators were replaced.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
        },
        '400': {
          description: 'Error code 2908: The list contains more than 100 users.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: 'The authenticated user owns this channel.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such channel exists.',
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
      summary: 'Get a specific channel moderator',
      description: 'This method gets a single moderator of the specified channel.',
      operationId: 'get_channel_moderator',
      tags: ['Channels\\Moderators'],
      responses: {
        '200': {
          description: 'The moderator was returned.',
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
      summary: 'Add a specific channel moderator',
      description:
        'This method adds a single user as a moderator to the specified channel. The authenticated user must be a follower to add them as a moderator.',
      operationId: 'add_channel_moderator',
      tags: ['Channels\\Moderators'],
      responses: {
        '403': {
          description:
            "The authenticated user doesn't own the channel, a user is already a moderator of the channel, or you tried to add a user that the authenticated user doesn't follow.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such channel exists, or no such user exists.',
          content: {
            'application/vnd.vimeo.user+json': {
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
      summary: 'Remove a specific channel moderator',
      description: 'This method removes a single moderator from the specified channel.',
      operationId: 'remove_channel_moderator',
      tags: ['Channels\\Moderators'],
      responses: {
        '204': { description: 'The moderator was removed.' },
        '403': {
          description:
            "The authenticated user doesn't own the channel, the user isn't a moderator of the channel, or you tried to remove the owner of the channel.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such channel exists, or no such user exists.',
          content: {
            'application/vnd.vimeo.user+json': {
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
      summary: 'Get all the users who can view a private channel',
      description:
        'This method gets all the users who have access to the specified private channel.',
      operationId: 'get_channel_privacy_users',
      tags: ['Channels\\Private channel members'],
      responses: {
        '200': {
          description: 'The users were returned.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
        },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: "Error code 3200: The authenticated user doesn't own this channel.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: "Error code 2204: You can't add this user to a channel of this type.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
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
      summary: 'Permit a list of users to view a private channel',
      description: 'This method gives multiple users access to the specified private channel.',
      operationId: 'set_channel_privacy_users',
      tags: ['Channels\\Private channel members'],
      responses: {
        '200': {
          description: 'The users can now view the private channel.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
        },
        '400': {
          description:
            "* Error code 2205: There was no request body, or the request body is malformed.\n* Error code 2900: At least one of the specified user accounts doesn't exist.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description: "Error code 3200: The authenticated user doesn't own this channel.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description:
            "Error code 2204: You can't add one or more of these users to a channel of this type.",
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      summary: 'Permit a specific user to view a private channel',
      description: 'This method gives a single user access to the specified private channel.',
      operationId: 'set_channel_privacy_user',
      tags: ['Channels\\Private channel members'],
      responses: {
        '200': { description: 'The user can now view the private channel.' },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: "Error code 3200: The authenticated user doesn't own this channel.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: "Error code 2204: You can't add this user to a channel of this type.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Restrict a user from viewing a private channel',
      description:
        'This method prevents a single user from being able to access the specified private channel.',
      operationId: 'delete_channel_privacy_user',
      tags: ['Channels\\Private channel members'],
      responses: {
        '204': { description: 'The user can no longer view the private channel.' },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '403': {
          description: "Error code 3200: The authenticated user doesn't own this channel.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: "Error code 2204: You can't add this user to a channel of this type.",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Get all the tags that have been added to a channel',
      description: 'This method gets all the tags that have been added to the specified channel.',
      operationId: 'get_channel_tags',
      tags: ['Channels\\Tags'],
      responses: {
        '200': {
          description: 'The tags were returned.',
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
            },
          },
        },
        '400': {
          description: 'No such channel exists.',
          content: {
            'application/vnd.vimeo.tag+json': {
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
      summary: 'Add a list of tags to a channel',
      description: 'This method adds multiple tags to the specified channel.',
      operationId: 'add_tags_to_channel',
      tags: ['Channels\\Tags'],
      responses: {
        '200': {
          description: 'The tags were added.',
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TagSchema))),
            },
          },
        },
        '400': {
          description:
            '* No such channel exists, or a parameter is invalid.\n* Error code 2501: You tried to add more than 20 tags to the channel.\n* Error code 2205: There was no request body, or the request body is malformed.',
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "Error code 3200: The authenticated user can't add tags to this channel.",
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Check if a tag has been added to a channel',
      description:
        'This method determines whether a specific tag has been added to the channel in question.',
      operationId: 'check_if_channel_has_tag',
      tags: ['Channels\\Tags'],
      responses: {
        '204': { description: 'The tag has been added to the channel.' },
        '400': {
          description: 'No such tag exists.',
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: "Error code 5000: The tag exists, but the channel isn't tagged by it.",
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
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
          word: Type.String({ examples: ['awesome'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:channel_id/tags/:word',
    describeRoute({
      summary: 'Add a specific tag to a channel',
      description: 'This method adds a single tag to the specified channel.',
      operationId: 'add_channel_tag',
      tags: ['Channels\\Tags'],
      responses: {
        '204': { description: 'The tag was added.' },
        '400': {
          description:
            '* The tag is invalid, or a parameter is invalid.\n* Error code 2501: The channel has already reached its maximum number of 20 tags.',
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "Error code 3200: The authenticated user can't add tags to this channel.",
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Remove a tag from a channel',
      description: 'This method removes a single tag from the specified channel.',
      operationId: 'delete_tag_from_channel',
      tags: ['Channels\\Tags'],
      responses: {
        '204': { description: 'The tag was removed.' },
        '400': {
          description: 'The tag is invalid, or a parameter is invalid.',
          content: {
            'application/vnd.vimeo.tag+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            "Error code 3200: The authenticated user can't remove tags from this channel.",
          content: {
            'application/vnd.vimeo.tag+json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['edit'] }],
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
      summary: 'Get all the followers of a channel',
      description: 'This method gets all the followers of a specific channel.',
      operationId: 'get_channel_subscribers',
      tags: ['Channels\\Subscriptions and subscribers'],
      responses: {
        '200': {
          description: 'The followers were returned.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
        },
        '404': {
          description: 'No such channel exists.',
          content: {
            'application/vnd.vimeo.user+json': {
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
      summary: 'Get all the videos in a channel',
      description: 'This method gets all the videos in a specific channel.',
      operationId: 'get_channel_videos',
      tags: ['Channels\\Videos'],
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
            'No videos have been added to this channel since the given `If-Modified-Since` header.',
        },
        '400': {
          description: 'The **sort** field is `default`, but the **direction** field has a value.',
          content: {
            'application/vnd.vimeo.video+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '404': {
          description: 'No such channel exists.',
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
      summary: 'Add a list of videos to a channel',
      description: 'This method gets all the videos in a specific channel.',
      operationId: 'add_videos_to_channel',
      tags: ['Channels\\Videos'],
      responses: {
        '200': { description: 'The videos were added.' },
        '403': {
          description:
            "The authenticated user isn't a moderator of the channel, or the video can't be added to the channel.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such channel exists, or no such user exists.',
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
      summary: 'Remove a list of videos from a channel',
      description: 'This method removes multiple videos from a specific channel.',
      operationId: 'remove_videos_from_channel',
      tags: ['Channels\\Videos'],
      responses: {
        '204': {
          description: 'The videos were removed.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VideoSchema)) } },
        },
        '403': {
          description:
            "The authenticated user isn't a moderator of this channel, or you can't remove this video from the channel.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such channel exists, or no such user exists.',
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
      summary: 'Get a specific video in a channel',
      description:
        'This method returns a specific video in a channel. You can use it to determine whether the video is in the channel.',
      operationId: 'get_channel_video',
      tags: ['Channels\\Videos'],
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
          description: 'No such channel exists.',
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
      summary: 'Add a specific video to a channel',
      description: 'This method adds a single video to the specified channel.',
      operationId: 'add_video_to_channel',
      tags: ['Channels\\Videos'],
      responses: {
        '204': { description: 'The video was added.' },
        '403': {
          description:
            "The video can't be added to channels, or the authenticated user isn't the moderator of this channel.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such channel exists, or no such video exists.',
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
      summary: 'Remove a specific video from a channel',
      description: 'This method removes a single video from the channel in question.',
      operationId: 'delete_video_from_channel',
      tags: ['Channels\\Videos'],
      responses: {
        '204': { description: 'The video was removed.' },
        '403': {
          description: "The authenticated user isn't a moderator of this channel.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegacyErrorSchema)) },
          },
        },
        '404': {
          description: 'No such channel exists, or no such video exists.',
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
      summary: 'Get all the comments on a video',
      description: 'This method returns all the comments on the specified video.',
      operationId: 'get_comments_alt1',
      tags: ['Videos\\Comments'],
      responses: {
        '200': {
          description: 'The comments were returned.',
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CommentSchema))),
            },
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
      summary: 'Add a comment to a video',
      description: 'This method adds a comment to the specified video.',
      operationId: 'create_comment_alt1',
      tags: ['Videos\\Comments'],
      responses: {
        '201': {
          description: 'The comment was added.',
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(CommentSchema)),
            },
          },
        },
        '400': {
          description: 'Error code 2207: The comment text is missing.',
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Error code 8003: The user credentials are invalid.',
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '403': {
          description:
            "* Error code 3301: The comment was flagged as spam.\n* Error code 3411: The authenticated user is unverified.\n* Error code 3412: The authenticated user can't comment.\n* Error code 3413: Comments are disabled for this video.",
          content: {
            'application/vnd.vimeo.comment+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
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
      summary: 'Get all the credited users in a video',
      description: 'This method returns all the credited users in a video.',
      operationId: 'get_video_credits_alt1',
      tags: ['Videos\\Credits'],
      responses: {
        '200': {
          description: 'The credited users were returned.',
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CreditSchema))),
            },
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
      summary: 'Credit a user in a video',
      description: 'This method adds a user credit to a video.',
      operationId: 'add_video_credit_alt1',
      tags: ['Videos\\Credits'],
      responses: {
        '201': {
          description: 'The credit was added.',
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(CreditSchema)),
            },
          },
        },
        '400': {
          description:
            '* A parameter is invalid.\n* The authenticated user has an unverified email address.\n* There is a user block between the video owner and the person receiving credit.',
          content: {
            'application/vnd.vimeo.credit+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
        '403': {
          description: "The authenticated user doesn't own the video.",
          content: {
            'application/vnd.vimeo.credit+json': {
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
            description: 'The Vimeo URI of the credited person.',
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
      summary: 'Get all the users who have liked a video',
      description: 'This method gets all the users who have liked a particular video.',
      operationId: 'get_video_likes_alt1',
      tags: ['Likes\\Essentials'],
      responses: {
        '200': {
          description: 'The users were returned.',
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
      summary: 'Get all the thumbnails of a video',
      description: 'This method returns all the thumbnail images of the specified video.',
      operationId: 'get_video_thumbnails_alt1',
      tags: ['Videos\\Thumbnails'],
      responses: {
        '200': {
          description: 'The thumbnails were returned.',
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
      summary: 'Add a video thumbnail',
      description: 'This method adds a thumbnail image to the specified video.',
      operationId: 'create_video_thumbnail_alt1',
      tags: ['Videos\\Thumbnails'],
      responses: {
        '201': {
          description: 'The thumbnail was created.',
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
                'Whether the image created by the **time** field should be the default thumbnail for the video.',
              examples: [true],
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
      summary: 'Get all the users who can view a private video',
      description:
        'This method returns all the users who have access to the specified private video.',
      operationId: 'get_video_privacy_users_alt1',
      tags: ['Videos\\Viewing privacy'],
      responses: {
        '200': {
          description: 'The users were returned.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
            },
          },
        },
        '400': {
          description: 'No users can view this private video by default.',
          content: {
            'application/vnd.vimeo.user+json': {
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
      summary: 'Permit a list of users to view a private video',
      description:
        'This method gives multiple users permission to view the specified private video. The body of the request should\nfollow our [batch request format](https://developer.vimeo.com/api/common-formats#working-with-batch-requests): each\nobject must contain a single uri field whose value is the URI of the user who can view the video.',
      operationId: 'add_video_privacy_users_alt1',
      tags: ['Videos\\Viewing privacy'],
      responses: {
        '200': {
          description: 'The users can now view the private video.',
          content: {
            'application/vnd.vimeo.user+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))),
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
      summary: 'Get all the text tracks of a video',
      description: 'This method returns all the text tracks of the specified video.',
      operationId: 'get_text_tracks_alt1',
      tags: ['Videos\\Text tracks'],
      responses: {
        '200': {
          description: 'The text tracks were returned.',
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TextTrackSchema))),
            },
          },
        },
        '404': {
          description: 'No such video exists.',
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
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
      summary: 'Add a text track to a video',
      description:
        'This method adds a text track to the specified video. For more information, see [Working with Text Track Uploads](https://developer.vimeo.com/api/upload/texttracks).',
      operationId: 'create_text_track_alt1',
      tags: ['Videos\\Text tracks'],
      responses: {
        '201': {
          description: 'The text track was added.',
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
              schema: resolver(toStandardSchemaV1(TextTrackSchema)),
            },
          },
        },
        '403': {
          description:
            "* The authenticated user can't add the text track.\n* Error code 2204: The request contains errors.",
          content: {
            'application/vnd.vimeo.video.texttrack+json': {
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
                'Whether the current text track is the *active text track*, or the one that appears in the player. Only one text track per language and type can be active.',
              examples: [true],
            }),
          ),
          language: Type.String({
            description:
              'The language of the text track. For a full list of supported language, use the [`/languages?filter=texttracks`](https://developer.vimeo.com/api/reference/videos#get_languages) endpoint.',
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
