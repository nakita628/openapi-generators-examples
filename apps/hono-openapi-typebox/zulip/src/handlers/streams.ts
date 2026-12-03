import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BasicChannelSchema,
  BasicChannelBaseSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  InvalidChannelErrorSchema,
  TopicsPolicySchema,
  SimpleSuccessResponse,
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

export const streamsHandler = new Hono()
  .get(
    '/streams/:stream_id/members',
    describeRoute({
      operationId: 'get-subscribers',
      summary: 'Get channel subscribers',
      tags: ['channels'],
      description:
        'Get all users subscribed to a channel.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        subscribers: Type.Optional(
                          Type.Array(Type.Integer(), {
                            description:
                              'A list containing the IDs of all active users who are subscribed\nto the channel.\n',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [{ result: 'success', msg: '', subscribers: [11, 26] }],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    InvalidChannelErrorSchema,
                    Type.Any({
                      description:
                        'An example JSON response for when the requested channel does not exist,\nor where the user does not have permission to access the target channel:\n',
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stream_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams',
    describeRoute({
      operationId: 'get-streams',
      summary: 'Get all channels',
      tags: ['channels'],
      description: 'Get all channels that the user [has access to](/help/channel-permissions).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        streams: Type.Optional(
                          Type.Array(
                            Type.Intersect([
                              BasicChannelBaseSchema,
                              Type.Object(
                                {
                                  stream_id: Type.Any(),
                                  name: Type.Any(),
                                  is_archived: Type.Any(),
                                  description: Type.Any(),
                                  date_created: Type.Any(),
                                  creator_id: Type.Union([Type.Any(), Type.Null()]),
                                  invite_only: Type.Any(),
                                  rendered_description: Type.Any(),
                                  is_web_public: Type.Any(),
                                  stream_post_policy: Type.Any(),
                                  message_retention_days: Type.Union([Type.Any(), Type.Null()]),
                                  default_push_notifications: Type.Any(),
                                  history_public_to_subscribers: Type.Any(),
                                  topics_policy: Type.Optional(Type.Any()),
                                  first_message_id: Type.Union([Type.Any(), Type.Null()]),
                                  folder_id: Type.Union([Type.Any(), Type.Null()]),
                                  is_recently_active: Type.Any(),
                                  is_announcement_only: Type.Any(),
                                  can_add_subscribers_group: Type.Optional(Type.Any()),
                                  can_remove_subscribers_group: Type.Any(),
                                  can_administer_channel_group: Type.Optional(Type.Any()),
                                  can_delete_any_message_group: Type.Optional(Type.Any()),
                                  can_delete_own_message_group: Type.Optional(Type.Any()),
                                  can_move_messages_out_of_channel_group: Type.Optional(Type.Any()),
                                  can_move_messages_within_channel_group: Type.Optional(Type.Any()),
                                  can_send_message_group: Type.Optional(Type.Any()),
                                  can_resolve_topics_group: Type.Optional(Type.Any()),
                                  can_subscribe_group: Type.Any(),
                                  can_create_topic_group: Type.Optional(Type.Any()),
                                  subscriber_count: Type.Any(),
                                  stream_weekly_traffic: Type.Union([
                                    Type.Integer({
                                      description:
                                        'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously,\nthis statistic was available only in subscription objects.\n',
                                    }),
                                    Type.Null(),
                                  ]),
                                  is_default: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Only present when [`include_default`][include_default]\nparameter is `true`.\n\nWhether the given channel is a\n[default channel](/help/set-default-channels-for-new-users).\n\n[include_default]: /api/get-streams#parameter-include_default\n',
                                    }),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ]),
                            {
                              description:
                                'A list of channel objects with details on the requested channels.\n',
                            },
                          ),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            msg: '',
                            result: 'success',
                            streams: [
                              {
                                can_add_subscribers_group: 10,
                                can_remove_subscribers_group: 10,
                                can_subscribe_group: 10,
                                creator_id: null,
                                date_created: 1691057093,
                                description: 'A private channel',
                                first_message_id: 18,
                                folder_id: 1,
                                is_recently_active: true,
                                history_public_to_subscribers: false,
                                invite_only: true,
                                is_announcement_only: false,
                                is_archived: false,
                                is_default: false,
                                is_web_public: false,
                                message_retention_days: null,
                                default_push_notifications: false,
                                name: 'management',
                                rendered_description: '<p>A private channel</p>',
                                stream_id: 2,
                                stream_post_policy: 1,
                                stream_weekly_traffic: null,
                                subscriber_count: 20,
                              },
                              {
                                can_add_subscribers_group: 9,
                                can_remove_subscribers_group: 9,
                                can_subscribe_group: 10,
                                creator_id: 12,
                                date_created: 1691057093,
                                description: 'A default public channel',
                                first_message_id: 21,
                                folder_id: null,
                                is_recently_active: true,
                                history_public_to_subscribers: true,
                                invite_only: false,
                                is_announcement_only: false,
                                is_archived: false,
                                is_default: true,
                                is_web_public: false,
                                message_retention_days: null,
                                default_push_notifications: false,
                                name: 'welcome',
                                rendered_description: '<p>A default public channel</p>',
                                stream_id: 1,
                                stream_post_policy: 1,
                                stream_weekly_traffic: null,
                                subscriber_count: 10,
                              },
                            ],
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_public: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_web_public: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_subscribed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          exclude_archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_all_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_default: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_owner_subscribed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_can_access_content: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
  .get(
    '/streams/:stream_id',
    describeRoute({
      operationId: 'get-stream-by-id',
      summary: 'Get a channel by ID',
      tags: ['channels'],
      description:
        'Fetch details for the channel with the ID `stream_id`.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n\nNew in Zulip 6.0 (feature level 132).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        stream: Type.Optional(BasicChannelSchema),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            msg: '',
                            result: 'success',
                            stream: {
                              description: 'A Scandinavian country',
                              first_message_id: 1,
                              folder_id: 1,
                              is_recently_active: true,
                              history_public_to_subscribers: true,
                              date_created: 1691057093,
                              creator_id: null,
                              invite_only: false,
                              is_announcement_only: false,
                              is_archived: false,
                              is_web_public: false,
                              message_retention_days: null,
                              default_push_notifications: false,
                              name: 'Denmark',
                              rendered_description: '<p>A Scandinavian country</p>',
                              stream_id: 7,
                              stream_post_policy: 1,
                              can_add_subscribers_group: 2,
                              can_remove_subscribers_group: 2,
                              can_subscribe_group: 2,
                              stream_weekly_traffic: null,
                              subscriber_count: 12,
                            },
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    InvalidChannelErrorSchema,
                    Type.Any({
                      description:
                        'An example JSON response for when the channel ID is not valid:\n',
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stream_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/streams/:stream_id',
    describeRoute({
      operationId: 'archive-stream',
      summary: 'Archive a channel',
      tags: ['channels'],
      description: '[Archive the channel](/help/archive-a-channel) with the ID `stream_id`.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    InvalidChannelErrorSchema,
                    Type.Any({
                      description:
                        'An example JSON response for when the supplied channel does not exist:\n',
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stream_id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/streams/:stream_id',
    describeRoute({
      operationId: 'update-stream',
      summary: 'Update a channel',
      tags: ['channels'],
      description:
        "Configure the channel with the ID `stream_id`. This endpoint supports\nan organization administrator editing any property of a channel,\nincluding:\n\n- Channel [name](/help/rename-a-channel) and [description](/help/change-the-channel-description)\n- Channel [permissions](/help/channel-permissions), including\n  [privacy](/help/change-the-privacy-of-a-channel) and [who can\n  send](/help/channel-posting-policy).\n\nNote that an organization administrator's ability to change a\n[private channel's permissions](/help/channel-permissions#private-channels)\ndepends on them being subscribed to the channel.\n\n**Changes**: Before Zulip 10.0 (feature level 362), channel privacy could not be\nedited for archived channels.\n\nRemoved `stream_post_policy` and `is_announcement_only`\nparameters in Zulip 10.0 (feature level 333), as permission to post\nin the channel is now controlled by `can_send_message_group`.\n",
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      InvalidChannelErrorSchema,
                      Type.Any({
                        description:
                          'An example JSON response for when the supplied channel does not exist:\n',
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'An example JSON response for when invalid combination of channel permission\nparameters are passed:\n',
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Invalid parameters', result: 'error' },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'An example JSON response for when trying to set moderation request channel to\nbe public:\n',
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'A moderation request channel cannot be public.',
                            result: 'error',
                          },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stream_id: Codec(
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
      'form',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description:
                'The new [description](/help/change-the-channel-description) for\nthe channel, in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should use the `max_stream_description_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to\ndetermine the maximum channel description length.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 4.0 (feature level 64).\n',
              examples: ['Discuss Italian history and travel destinations.'],
            }),
          ),
          new_name: Type.Optional(
            Type.String({
              description:
                'The new name for the channel.\n\nClients should use the `max_stream_name_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel name length.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 4.0 (feature level 64).\n',
              examples: ['Italy'],
            }),
          ),
          is_private: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_web_public: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          history_public_to_subscribers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_default_stream: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          message_retention_days: Type.Optional(
            Type.Union(
              [
                Type.String(),
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ],
              {
                description:
                  'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). Two special string format\nvalues are supported:\n\n- `"realm_default"`: Return to the organization-level setting.\n- `"unlimited"`: Retain messages forever.\n\n**Changes**: Prior to Zulip 5.0 (feature level 91), retaining\nmessages forever was encoded using `"forever"` instead of\n`"unlimited"`.\n\nNew in Zulip 3.0 (feature level 17).\n',
                examples: ['20'],
              },
            ),
          ),
          default_push_notifications: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          folder_id: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          topics_policy: Type.Optional(TopicsPolicySchema),
          can_add_subscribers_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to add subscribers to this\nchannel expressed as an [update to a group-setting\nvalue][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nUsers who can administer the channel or have similar realm-level\npermissions can add subscribers to a public channel regardless\nof the value of this setting.\n\nUsers in this group need not be subscribed to a private channel to\nadd subscribers to it.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 342). Previously, there was no\nchannel-level setting for this permission.\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_remove_subscribers_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to unsubscribe others from this\nchannel expressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nOrganization administrators can unsubscribe others from a channel as though\nthey were in this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349), channel administrators\ncould not unsubscribe other users if they were not an organization\nadministrator or part of `can_remove_subscribers_group`. Realm administrators\nwere not allowed to unsubscribe other users from a private channel if they\nwere not subscribed to that channel.\n\nPrior to Zulip 10.0 (feature level 320), this value was always the integer\nID of a system group.\n\nBefore Zulip 8.0 (feature level 197), the `can_remove_subscribers_group`\nsetting was named `can_remove_subscribers_group_id`.\n\nNew in Zulip 7.0 (feature level 161).\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_administer_channel_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to administer this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nOrganization administrators can administer every channel as though they were\nin this group without being explicitly listed here.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to add other subscribers to the channel.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349) a user needed to\n[have content access](/help/channel-permissions) to a channel in order\nto modify it. The exception to this rule was that organization\nadministrators can edit channel names and descriptions without having\nfull access to the channel.\n\nNew in Zulip 10.0 (feature level 325). Prior to this\nchange, the permission to administer channels was limited to realm\nadministrators.\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_delete_any_message_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to delete any message in the channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete any message in the channel.\n\nUsers present in the organization-level `can_delete_any_message_group` setting\ncan always delete any message in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in `can_delete_any_message_group` were able\ndelete any message in the organization.\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_delete_own_message_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to delete the messages that they have\nsent in the channel expressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete their own message in the channel.\n\nUsers with permission to delete any message in the channel\nand users present in the organization-level `can_delete_own_message_group` setting\ncan always delete their own messages in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in the organization-level `can_delete_any_message_group`\nand `can_delete_own_message_group` settings were able delete their own messages in\nthe organization.\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_move_messages_out_of_channel_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to move messages out of this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages out of the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_channels_group` setting can always move messages\nout of the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_channels_group` were able\nmove messages between channels.\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_move_messages_within_channel_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to move messages within this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages within the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_topics_group` setting can always move messages\nwithin the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_topics_group` were able\nmove messages between topics of a channel.\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_send_message_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to post in this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\nNote that using this permission to send a message to a new topic requires\nalso having permission to create new topics in the channel.\n\n**Changes**: New in Zulip 10.0 (feature level 333). Previously\n`stream_post_policy` field used to control the permission to\npost in the channel.\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_subscribe_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to subscribe themselves to this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nEveryone, excluding guests, can subscribe to any public channel\nirrespective of this setting.\n\nUsers in this group can subscribe to a private channel as well.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 357).\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_resolve_topics_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to resolve topics in this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nUsers who have similar realm-level permissions can resolve topics\nin a channel regardless of the value of this setting.\n\n**Changes**: New in Zulip 11.0 (feature level 402).\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          can_create_topic_group: Type.Optional(
            Type.Intersect([
              Type.Any({
                description:
                  'The set of users who have permission to create new topics in this channel\nexpressed as an [update to a group-setting value][update-group-setting].\n\nNote that using this permission requires also having permission to send\nmessages in the channel.\n\nFor [private channels with protected history](/help/channel-permissions#private-channels),\nthis setting can only be set to `role:everyone` [system group][system-groups].\n\n**Changes**: New in Zulip 12.0 (feature level 441). Previously, if you\ncould send messages in a channel, you could create topics in the channel.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n',
                examples: [{ new: { direct_members: [10], direct_subgroups: [11] }, old: 15 }],
              }),
              Type.Object(
                {
                  new: Type.Intersect([
                    Type.Any({
                      description:
                        'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
                    }),
                    Type.Union([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Object(
                        {
                          direct_members: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                              },
                            ),
                          ),
                          direct_subgroups: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              {
                                description:
                                  'The list of IDs of the groups in the collection of users with this permission.\n',
                              },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description: 'An object with these fields:\n',
                        },
                      ),
                    ]),
                  ]),
                  old: Type.Optional(
                    Type.Intersect([
                      Type.Any({
                        description:
                          'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
                      }),
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Object(
                          {
                            direct_members: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                                },
                              ),
                            ),
                            direct_subgroups: Type.Optional(
                              Type.Array(
                                Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                {
                                  description:
                                    'The list of IDs of the groups in the collection of users with this permission.\n',
                                },
                              ),
                            ),
                          },
                          {
                            additionalProperties: false,
                            description: 'An object with these fields:\n',
                          },
                        ),
                      ]),
                    ]),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/streams/:stream_id/email_address',
    describeRoute({
      operationId: 'get-stream-email-address',
      summary: "Get channel's email address",
      tags: ['channels'],
      description:
        "Get email address of a channel.\n\nNote that only users with permission to post messages in the channel\ncan access the channel's email address.\n\n**Changes**: Prior to Zulip 12.0 (feature level 448), users without\npermission to post messages in the channel could access the channel's email\nif they had metadata access.\n\nNew in Zulip 8.0 (feature level 226).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        email: Type.Optional(
                          Type.String({ description: 'Email address of the channel.\n' }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            result: 'success',
                            msg: '',
                            email: 'test.af64447e9e39374841063747ade8e6b0.show-sender@testserver',
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    InvalidChannelErrorSchema,
                    Type.Any({
                      description:
                        'An example JSON response for when the requested channel does not exist,\nor where the user does not have permission to access the target channel:\n',
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stream_id: Codec(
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
          sender_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/streams/:stream_id/delete_topic',
    describeRoute({
      operationId: 'delete-topic',
      summary: 'Delete a topic',
      tags: ['channels'],
      description:
        'Delete all messages in a topic.\n\nTopics are a field on messages (not an independent data structure), so\ndeleting all the messages in the topic deletes the topic from Zulip.\n\nBecause this endpoint deletes messages in batches, it is possible for\nthe request to time out after only deleting some messages in the topic.\nWhen this happens, the `complete` boolean field in the success response\nwill be `false`. Clients should repeat the request when handling such a\nresponse. If all messages in the topic were deleted, then the success\nresponse will return `"complete": true`.\n\n**Changes**: Before Zulip 9.0 (feature level 256), the server never sent\n[`stream` op: `update`](/api/get-events#stream-update) events with an\nupdated `first_message_id` for a channel when the oldest message that\nhad been sent to it changed.\n\nBefore Zulip 8.0 (feature level 211), if the server\'s\nprocessing was interrupted by a timeout, but some messages in the topic\nwere deleted, then it would return `"result": "partially_completed"`,\nalong with a `code` field for an error string, in the success response\nto indicate that there was a timeout and that the client should repeat\nthe request.\n\nAs of Zulip 6.0 (feature level 154), instead of returning an error\nresponse when a request times out after successfully deleting some of\nthe messages in the topic, a success response is returned with\n`"result": "partially_completed"` to indicate that some messages were\ndeleted.\n\nBefore Zulip 6.0 (feature level 147), this request did a single atomic\noperation, which could time out for very large topics. As of this\nfeature level, messages are deleted in batches, starting with the newest\nmessages, so that progress is made even if the request times out and\nreturns an error.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        complete: Type.Boolean({
                          description:
                            'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
                        }),
                      },
                      {
                        additionalProperties: false,
                        examples: [{ msg: '', result: 'success', complete: true }],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'Error when the user does not have permission\nto delete topics in this organization:\n',
                      examples: [
                        {
                          result: 'error',
                          msg: 'Must be an organization administrator',
                          code: 'UNAUTHORIZED_PRINCIPAL',
                        },
                      ],
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stream_id: Codec(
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
      'form',
      toStandardSchemaV1(
        Type.Object({
          topic_name: Type.String({
            description:
              'The name of the topic to delete.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
            examples: ['new coffee machine'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
