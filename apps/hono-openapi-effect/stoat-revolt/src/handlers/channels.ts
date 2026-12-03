import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  UserSchema,
  IdSchema,
  ChannelSchema,
  DataEditChannelSchema,
  InviteSchema,
  DataCreateInviteSchema,
  MessageSchema,
  DataMessageSendSchema,
  BulkMessageResponseSchema,
  MessageSortSchema,
  DataMessageSearchSchema,
  DataEditMessageSchema,
  OptionsBulkDeleteSchema,
  DataCreateGroupSchema,
  CreateVoiceUserResponseSchema,
  DataJoinCallSchema,
  DataSetRolePermissionsSchema,
  DataDefaultChannelPermissionsSchema,
  WebhookSchema,
  CreateWebhookBodySchema,
} from '../components'

export const channelsHandler = new Hono()
  .put(
    '/channels/:target/ack/:message',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Acknowledge Message',
      description:
        "Lets the server and all other clients know that we've seen this message id in this channel.",
      operationId: 'channel_ack_ack',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, message: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target',
    describeRoute({
      tags: ['Channel Information'],
      summary: 'Fetch Channel',
      description: 'Fetch channel by its id.',
      operationId: 'channel_fetch_fetch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target',
    describeRoute({
      tags: ['Channel Information'],
      summary: 'Close Channel',
      description: 'Deletes a server channel, leaves a group or closes a group.',
      operationId: 'channel_delete_delete',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          leave_silently: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Whether to not send a leave message' }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target',
    describeRoute({
      tags: ['Channel Information'],
      summary: 'Edit Channel',
      description: 'Edit a channel object by its id.',
      operationId: 'channel_edit_edit',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataEditChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/members',
    describeRoute({
      tags: ['Groups'],
      summary: 'Fetch Group Members',
      description:
        'Retrieves all users who are part of this group.\n\nThis may not return full user information if users are not friends but have mutual connections.',
      operationId: 'members_fetch_fetch_members',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/invites',
    describeRoute({
      tags: ['Channel Invites'],
      summary: 'Create Invite',
      description: 'Creates an invite to this channel.\n\nChannel must be a `TextChannel`.',
      operationId: 'invite_create_create_invite',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InviteSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataCreateInviteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Fetch Messages',
      description: 'Fetch multiple messages.',
      operationId: 'message_query_query',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMessageResponseSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(100n),
                  ),
                ),
              ),
            ).annotate({
              description:
                'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
            }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Message id before which messages should be fetched' }),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({ description: 'Message id after which messages should be fetched' }),
          ),
          sort: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(MessageSortSchema)),
            ).annotate({ description: 'Message sort direction' }),
          ),
          nearby: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 26, {
                  expected: 'a string of 26 characters',
                }),
              ),
            ).annotate({
              description:
                "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
            }),
          ),
          include_users: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description: 'Whether to include user (and member, if server channel) objects',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Send Message',
      description: 'Sends a message to the given channel.',
      operationId: 'message_send_message_send',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataMessageSendSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/search',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Search for Messages',
      description: 'This route searches for messages within the given parameters.',
      operationId: 'message_search_search',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMessageResponseSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator('json', Schema.toStandardSchemaV1(DataMessageSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages/:msg/pin',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Pins a message',
      description: 'Pins a message by its id.',
      operationId: 'message_pin_message_pin',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/pin',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Unpins a message',
      description: 'Unpins a message by its id.',
      operationId: 'message_unpin_message_unpin',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages/:msg',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Fetch Message',
      description: 'Retrieves a message by its id.',
      operationId: 'message_fetch_fetch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Delete Message',
      description: "Delete a message you've sent or one you have permission to delete.",
      operationId: 'message_delete_delete',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target/messages/:msg',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Edit Message',
      description: "Edits a message that you've previously sent.",
      operationId: 'message_edit_edit',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    validator('json', Schema.toStandardSchemaV1(DataEditMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/bulk',
    describeRoute({
      tags: ['Messaging'],
      summary: 'Bulk Delete Messages',
      description:
        "Delete multiple messages you've sent or one you have permission to delete.\n\nThis will always require `ManageMessages` permission regardless of whether you own the message or not.\n\nMessages must have been sent within the past 1 week.",
      operationId: 'message_bulk_delete_bulk_delete_messages',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OptionsBulkDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/create',
    describeRoute({
      tags: ['Groups'],
      summary: 'Create Group',
      description: 'Create a new group channel.',
      operationId: 'group_create_create_group',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(DataCreateGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:group_id/recipients/:member_id',
    describeRoute({
      tags: ['Groups'],
      summary: 'Add Member to Group',
      description: 'Adds another user to the group.',
      operationId: 'group_add_member_add_member',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: IdSchema, member_id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:group_id/recipients/:member_id',
    describeRoute({
      tags: ['Groups'],
      summary: 'Remove Member from Group',
      description: 'Removes a user from the group.',
      operationId: 'group_remove_member_remove_member',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: IdSchema, member_id: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/join_call',
    describeRoute({
      tags: ['Voice'],
      summary: 'Join Call',
      description: 'Asks the voice server for a token to join the call.',
      operationId: 'voice_join_call',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateVoiceUserResponseSchema)),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator('json', Schema.toStandardSchemaV1(DataJoinCallSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/end_ring/:target_user',
    describeRoute({
      tags: ['Voice'],
      summary: 'Stop Ring',
      description:
        'Stops ringing a specific user in a dm call. You must be in the call to use this endpoint, returns NotConnected otherwise. Only valid in DM/Group channels, will return NoEffect in servers. Returns NotFound if the user is not in the dm/group channel',
      operationId: 'voice_stop_ring_stop_ring',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, target_user: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/:role_id',
    describeRoute({
      tags: ['Channel Permissions'],
      summary: 'Set Role Permission',
      description:
        'Sets permissions for the specified role in this channel.\n\nChannel must be a `TextChannel`.',
      operationId: 'permissions_set_set_role_permissions',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, role_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataSetRolePermissionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/default',
    describeRoute({
      tags: ['Channel Permissions'],
      summary: 'Set Default Permission',
      description:
        'Sets permissions for the default role in this channel.\n\nChannel must be a `Group` or `TextChannel`.',
      operationId: 'permissions_set_default_set_default_channel_permissions',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DataDefaultChannelPermissionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/messages/:msg/reactions/:emoji',
    describeRoute({
      tags: ['Interactions'],
      summary: 'Add Reaction to Message',
      description: 'React to a given message.',
      operationId: 'message_react_react_message',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ target: IdSchema, msg: IdSchema, emoji: IdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions/:emoji',
    describeRoute({
      tags: ['Interactions'],
      summary: 'Remove Reaction(s) to Message',
      description:
        "Remove your own, someone else's or all of a given reaction.\n\nRequires `ManageMessages` if changing others' reactions.",
      operationId: 'message_unreact_unreact_message',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ target: IdSchema, msg: IdSchema, emoji: IdSchema }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "Remove a specific user's reaction",
            }),
          ),
          remove_all: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Remove all reactions' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions',
    describeRoute({
      tags: ['Interactions'],
      summary: 'Remove All Reactions from Message',
      description:
        "Remove your own, someone else's or all of a given reaction.\n\nRequires `ManageMessages` permission.",
      operationId: 'message_clear_reactions_clear_reactions',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ target: IdSchema, msg: IdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/webhooks',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Gets all webhooks',
      description: 'Gets all webhooks inside the channel',
      operationId: 'webhook_fetch_all_fetch_webhooks',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WebhookSchema))),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/webhooks',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Creates a webhook',
      description: 'Creates a webhook which 3rd party platforms can use to send messages',
      operationId: 'webhook_create_create_webhook',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookSchema)) },
          },
        },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: IdSchema }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-audit-log-reason': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateWebhookBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
