import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AttachmentSchema = Schema.Struct({
  ts: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1970-01-01T00:00:00.000Z'] }),
  ),
  title: Schema.optionalKey(Schema.String),
  title_link: Schema.optionalKey(Schema.String),
  title_link_download: Schema.optionalKey(Schema.Boolean),
  image_dimensions: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [444] }),
      ),
      height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [360] }),
      ),
    }),
  ),
  image_preview: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['/9j/2wBDAAYEBQ...'] }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['/file-upload/PNTaE9SBQasdpAwk2/img_1.jpg'] }),
  ),
  image_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['image/jpeg'] })),
  image_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [26674] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['file'] })),
  description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const SubscriptionSchema = Schema.Struct({
  _id: Schema.optionalKey(Schema.String),
  open: Schema.optionalKey(Schema.Boolean),
  alert: Schema.optionalKey(Schema.Boolean),
  unread: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  userMentions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  groupMentions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ts: Schema.optionalKey(Schema.String),
  rid: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  fname: Schema.optionalKey(Schema.NullOr(Schema.String)),
  t: Schema.optionalKey(Schema.String),
  u: Schema.optionalKey(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  _updatedAt: Schema.optionalKey(Schema.String),
  ls: Schema.optionalKey(Schema.String),
  E2EKey: Schema.optionalKey(Schema.String),
  draft: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unfinished message draft for the room.' }),
  ),
  threadDrafts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "The unfinished thread reply drafts, keyed by the ID of each thread's main message.",
    }),
  ),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const XmppFederationSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the XMPP federation data.',
      jsonSchemaExamples: [1],
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The workspace's role for the room. Rooms created on this workspace have the `host-muc` role.",
      jsonSchemaExamples: ['host-muc'],
    }),
  ),
  muc: Schema.optionalKey(
    Schema.String.annotate({
      description: "The room's XMPP address, built as `<room name>@<MUC subdomain>.<XMPP domain>`.",
      jsonSchemaExamples: ['xmpp-public@conference.chat.example.com'],
    }),
  ),
  origin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The XMPP domain of the server that hosts the room.',
      jsonSchemaExamples: ['chat.example.com'],
    }),
  ),
}).annotate({
  description:
    'XMPP federation details of a room created with `extraData.xmppFederated` set to `true`. Returned only for XMPP federated rooms.',
})

export type XmppFederation = Schema.Schema.Type<typeof XmppFederationSchema>

export const OptionalRoomIdParamsSchema = Schema.String
export const OptionalRoomNameParamsSchema = Schema.String
export const RoomIdParamsSchema = Schema.String
export const OptionalTeamIdParamsSchema = Schema.String
export const OptionalTeamNameParamsSchema = Schema.String
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const CountParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const SortParamsSchema = Schema.Unknown
export const AuthTokenParamsSchema = Schema.String
export const UserIdParamsSchema = Schema.String
export const FilterNameParamsSchema = Schema.String
export const FilterTypeGroupParamsSchema = Schema.String

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
        errorType: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}

export const postApiV1ChannelsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the channel.' }),
      members: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'An array of the users to be added to the channel when it is created.',
        }),
      ),
      readOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Set if the channel is read only or not. It is `false` by default.',
        }),
      ),
      excludeSelf: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
        }),
      ),
      customFields: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
        }),
      ),
      extraData: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            broadcast: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the channel should be a broadcast room.',
              }),
            ),
            encrypted: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the channel should be encrypted.' }),
            ),
            teamId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
              }),
            ),
            topic: Schema.optionalKey(
              Schema.String.annotate({ description: 'The topic of the channel.' }),
            ),
            federated: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the channel should be federated (Matrix federation).',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['broadcast', 'encrypted', 'teamId', 'topic', 'federated'].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsAddAllHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's ID." }),
      activeUsersOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Add only active users. It is `false` by default.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.Struct({})),
          topic: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsAddLeaderHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The channel ID.' }),
      userId: Schema.String.annotate({ description: 'The ID of the user to be made leader.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1ChannelsAddModeratorHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The channel ID.' }),
      userId: Schema.String.annotate({
        description: 'The user ID that you want to set as the moderator.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1ChannelsAddOwnerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The channel ID.' }),
      userId: Schema.String.annotate({
        description: 'The user ID that you want to set as the channel owner.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1ChannelsAnonymousreadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            groupable: Schema.optionalKey(Schema.Boolean),
            blocks: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  blockId: Schema.optionalKey(Schema.String),
                  callId: Schema.optionalKey(Schema.String),
                  appId: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            ts: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            rid: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            md: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
            attachments: Schema.optionalKey(Schema.Array(AttachmentSchema)),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsArchiveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The channel ID that you want to archive.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1ChannelsCloseHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'The channel ID that you want to close from your list.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1ChannelsCountersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
      userId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['RtycPC29hqLJfT9xj'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      joined: Schema.optionalKey(Schema.Boolean),
      members: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      unreads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      unreadsFrom: Schema.optionalKey(Schema.String),
      msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      latest: Schema.optionalKey(Schema.String),
      userMentions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter the room ID. This parameter is required if no `roomName` is provided.',
          jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
        }),
      ),
      roomName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter the room name. This parameter is required if no `roomId` is provided.',
          jsonSchemaExamples: ['general'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1ChannelsFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Unknown),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      typeGroup: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      files: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            userId: Schema.optionalKey(Schema.String),
            store: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            identify: Schema.optionalKey(
              Schema.Struct({
                format: Schema.optionalKey(Schema.String),
                size: Schema.optionalKey(
                  Schema.Struct({
                    width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              }),
            ),
            complete: Schema.optionalKey(Schema.Boolean),
            etag: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
            progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            token: Schema.optionalKey(Schema.String),
            uploadedAt: Schema.optionalKey(Schema.String),
            uploading: Schema.optionalKey(Schema.Boolean),
            url: Schema.optionalKey(Schema.String),
            typeGroup: Schema.optionalKey(Schema.String),
            user: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Unknown),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      latest: Schema.optionalKey(Schema.String),
      oldest: Schema.optionalKey(Schema.String),
      inclusive: Schema.optionalKey(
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
      showThreadMessages: Schema.optionalKey(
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
      unreads: Schema.optionalKey(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      files: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            userId: Schema.optionalKey(Schema.String),
            store: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            identify: Schema.optionalKey(
              Schema.Struct({
                format: Schema.optionalKey(Schema.String),
                size: Schema.optionalKey(
                  Schema.Struct({
                    width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              }),
            ),
            complete: Schema.optionalKey(Schema.Boolean),
            etag: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
            progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            token: Schema.optionalKey(Schema.String),
            uploadedAt: Schema.optionalKey(Schema.String),
            uploading: Schema.optionalKey(Schema.Boolean),
            url: Schema.optionalKey(Schema.String),
            typeGroup: Schema.optionalKey(Schema.String),
            user: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.Struct({})),
          topic: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsInviteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description: "The channel's ID. This parameter is required if no `roomName` is provided.",
          jsonSchemaExamples: ['nSYqWzZ4GsKTX4dyK'],
        }),
      ),
      roomName: Schema.optionalKey(
        Schema.String.annotate({
          description: "The channel's name. This parameter is required if no `roomId` is provided.",
          jsonSchemaExamples: ['general'],
        }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
          jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
        }),
      ),
      userIds: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
          jsonSchemaExamples: [['ByehQjC44FwMeiLbX', 'Wq3kLm8TzR2vNpX5d']],
        }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
          jsonSchemaExamples: ['john.doe'],
        }),
      ),
      user: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
          jsonSchemaExamples: ['john.doe'],
        }),
      ),
      usernames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
          jsonSchemaExamples: [['john.doe', 'jane.doe']],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.Struct({})),
          description: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          federated: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lm: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              t: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              groupable: Schema.optionalKey(Schema.Boolean),
              blocks: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    blockId: Schema.optionalKey(Schema.String),
                    callId: Schema.optionalKey(Schema.String),
                    appId: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              rid: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsJoinHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The channel ID.' }),
      joinCode: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.Struct({})),
          topic: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsKickHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's id" }),
      userId: Schema.String.annotate({ description: 'The id of the user to be removed.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.Struct({})),
          topic: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsLeaveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The channel ID that you want to leave.',
          jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsListJoinedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            customFields: Schema.optionalKey(Schema.Struct({})),
            description: Schema.optionalKey(Schema.String),
            broadcast: Schema.optionalKey(Schema.Boolean),
            encrypted: Schema.optionalKey(Schema.Boolean),
            federated: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            ts: Schema.optionalKey(Schema.String),
            ro: Schema.optionalKey(Schema.Boolean),
            default: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
            lm: Schema.optionalKey(Schema.String),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                t: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                groupable: Schema.optionalKey(Schema.Boolean),
                blocks: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      blockId: Schema.optionalKey(Schema.String),
                      callId: Schema.optionalKey(Schema.String),
                      appId: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                rid: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
                urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                md: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            topic: Schema.optionalKey(Schema.String),
            muted: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            unmuted: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            customFields: Schema.optionalKey(Schema.Struct({})),
            topic: Schema.optionalKey(Schema.String),
            broadcast: Schema.optionalKey(Schema.Boolean),
            encrypted: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            ts: Schema.optionalKey(Schema.String),
            ro: Schema.optionalKey(Schema.Boolean),
            default: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                rid: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                _updatedAt: Schema.optionalKey(Schema.String),
                urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                md: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                groupable: Schema.optionalKey(Schema.Boolean),
                blocks: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      text: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          text: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      blockId: Schema.optionalKey(Schema.String),
                      appId: Schema.optionalKey(Schema.String),
                      elements: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            text: Schema.optionalKey(Schema.String),
                            emoji: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                editedAt: Schema.optionalKey(Schema.String),
                editedBy: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ),
            lm: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            federated: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: ["['online', 'away']"] }),
      ),
      filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['my-nickname'] })),
      sort: Schema.optionalKey(Schema.Unknown),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      members: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            nickname: Schema.optionalKey(Schema.String),
            avatarETag: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String,
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      mentionIds: Schema.optionalKey(Schema.String),
      starredIds: Schema.optionalKey(Schema.String),
      pinned: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            md: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
            replies: Schema.optionalKey(Schema.Array(Schema.String)),
            tcount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            tlm: Schema.optionalKey(Schema.String),
            attachments: Schema.optionalKey(Schema.Array(AttachmentSchema)),
            editedAt: Schema.optionalKey(Schema.String),
            editedBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            reactions: Schema.optionalKey(Schema.Struct({})),
            t: Schema.optionalKey(Schema.String),
            _hidden: Schema.optionalKey(Schema.Boolean),
            parent: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsModeratorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      moderators: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsOnlineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ _id: Schema.String.annotate({ jsonSchemaExamples: ['5HmCfpoB7jp2uibTC'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      online: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsOpenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ roomId: Schema.String.annotate({ description: "The channel's ID." }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1ChannelsRemoveLeaderHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's id" }),
      userId: Schema.String.annotate({ description: "The user's id" }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1ChannelsRemoveModeratorHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's id" }),
      userId: Schema.String.annotate({ description: "The user's id" }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1ChannelsRemoveOwnerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's id" }),
      userId: Schema.String.annotate({ description: "The user's id" }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1ChannelsRenameHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's ID." }),
      name: Schema.String.annotate({
        description: 'The new name of the channel. It can not be the same as the current name.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      roles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsSetAnnouncementHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's id" }),
      announcement: Schema.String.annotate({
        description: 'The announcement to set for the channel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      announcement: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsSetCustomFieldsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        roomId: Schema.String.annotate({
          description:
            "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
        }),
        customFields: Schema.Struct({ organization: Schema.optionalKey(Schema.String) }).annotate({
          description: 'The custom fields to set for the channel.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['organization'].every((key) => key in input))),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(
            Schema.Struct({ organization: Schema.optionalKey(Schema.String) }),
          ),
          topic: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: Schema.optionalKey(Schema.String),
          announcement: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsSetDefaultHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The channel ID.' }),
      default: Schema.Boolean.annotate({
        description: 'Boolean of whether the room is default or not.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          joinCodeRequired: Schema.optionalKey(Schema.Boolean),
          muted: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          default: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsSetDescriptionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The channel ID.' }),
      description: Schema.String.annotate({
        description: 'The description to set for the channel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsSetJoinCodeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's ID." }),
      joinCode: Schema.String.annotate({
        description: 'The join code that will be required for any user to join this channel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(
            Schema.Struct({ organization: Schema.optionalKey(Schema.String) }),
          ),
          topic: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: Schema.optionalKey(Schema.String),
          announcement: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          joinCodeRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsSetPurposeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's id" }),
      purpose: Schema.String.annotate({ description: 'The description to set for the channel.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      purpose: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsSetReadOnlyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The channel ID.' }),
      readOnly: Schema.Boolean.annotate({
        description: 'Boolean of whether the room is read-only or not.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          joinCodeRequired: Schema.optionalKey(Schema.Boolean),
          muted: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsSetTopicHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's ID." }),
      topic: Schema.String.annotate({ description: "The channel's topic" }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsSetTypeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
      }),
      type: Schema.String.annotate({
        description:
          "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          joinCodeRequired: Schema.optionalKey(Schema.Boolean),
          muted: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsUnarchiveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The channel ID that you want to unarchive.',
          jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1ChannelsGetAllUserMentionsByChannelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mentions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            mentions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                  type: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            md: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ChannelsGetIntegrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      integrations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            enabled: Schema.optionalKey(Schema.Boolean),
            username: Schema.optionalKey(Schema.String),
            alias: Schema.optionalKey(Schema.String),
            avatar: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            triggerWords: Schema.optionalKey(Schema.Array(Schema.String)),
            urls: Schema.optionalKey(Schema.Array(Schema.String)),
            token: Schema.optionalKey(Schema.String),
            script: Schema.optionalKey(Schema.String),
            scriptEnabled: Schema.optionalKey(Schema.Boolean),
            impersonateUser: Schema.optionalKey(Schema.Boolean),
            scriptCompiled: Schema.optionalKey(Schema.String),
            scriptError: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            userId: Schema.optionalKey(Schema.String),
            channel: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            _createdAt: Schema.optionalKey(Schema.String),
            _createdBy: Schema.optionalKey(
              Schema.Struct({
                username: Schema.optionalKey(Schema.String),
                _id: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1ChannelsConvertToTeamHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      team: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          createdAt: Schema.optionalKey(Schema.String),
          createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
          roomId: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RoomsSaveNotificationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: "The channel's id" }),
      notifications: Schema.Struct({
        desktopNotifications: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
          }),
        ),
        disableNotifications: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
          }),
        ),
        emailNotifications: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
          }),
        ),
        audioNotificationValue: Schema.optionalKey(
          Schema.String.annotate({ description: 'The value for audio notification sound.' }),
        ),
        desktopNotificationDuration: Schema.optionalKey(
          Schema.String.annotate({ description: 'The value for desktop notification duration.' }),
        ),
        audioNotifications: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
          }),
        ),
        unreadAlert: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
          }),
        ),
        hideUnreadStatus: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
          }),
        ),
        mobilePushNotifications: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
          }),
        ),
      }).annotate({ description: 'The object that contains the following parameters.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RoomsSaveDraftHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        rid: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'The room ID.' }),
        draft: Schema.String.annotate({
          description: 'The draft text. Send an empty string to clear the draft.',
        }),
        tmid: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[^.$]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['rid', 'draft', 'tmid'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1RoomsAdminRoomsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rooms: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            broadcast: Schema.optionalKey(Schema.Boolean),
            federated: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            ro: Schema.optionalKey(Schema.Boolean),
            default: Schema.optionalKey(Schema.Boolean),
            topic: Schema.optionalKey(Schema.String),
            announcement: Schema.optionalKey(Schema.String),
            customFields: Schema.optionalKey(
              Schema.Struct({}).annotate({ description: 'The custom fields set on the room.' }),
            ),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RoomsCleanHistoryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The room ID.' }),
      latest: Schema.String.annotate({ description: 'The end of time range of messages.' }),
      oldest: Schema.String.annotate({ description: 'The start of the time range of messages.' }),
      inclusive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
        }),
      ),
      excludePinned: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether pinned messages should be deleted. By default, the value is false.',
        }),
      ),
      filesOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to only delete files and keep messages intact. By default, the value is false.',
        }),
      ),
      users: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
        }),
      ),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The amount of messages to prune. By default, the value is 0 (all).',
        }),
      ),
      ignoreDiscussion: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: "If true, discussions aren't pruned. By default, the value is false.",
      }),
      ignoreDiscussionOrigin: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
      }),
      ignoreThreads: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: "If true, threads aren't pruned. By default, the value is false.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1RoomsHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String,
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      previous: Schema.optionalKey(Schema.String),
      next: Schema.optionalKey(Schema.String),
      aroundId: Schema.optionalKey(Schema.String),
      lastSeen: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      showThreadMessages: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          }),
        ).annotate({ description: 'The messages, ordered newest first.' }),
      ),
      cursor: Schema.optionalKey(
        Schema.Struct({
          next: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The cursor for newer messages, or `null` if there are none.',
            }),
          ),
          previous: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The cursor for older messages, or `null` if there are none.',
            }),
          ),
        }),
      ),
      firstUnread: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The oldest unread message that was not loaded in this response. Returned only when `lastSeen` is provided and unread messages exist beyond the returned messages.',
        }),
      ),
      unreadNotLoaded: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of unread messages newer than `lastSeen` that were not loaded in this response.',
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      room: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          _updatedAt: Schema.optionalKey(Schema.String),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          default: Schema.optionalKey(Schema.Boolean),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              t: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              alias: Schema.optionalKey(Schema.NullOr(Schema.String)),
              attachments: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              file: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                  type: Schema.optionalKey(Schema.String),
                }),
              ),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              groupable: Schema.optionalKey(Schema.Boolean),
              drid: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
            }),
          ),
          lm: Schema.optionalKey(Schema.String),
        }),
      ),
      classificationBanner: Schema.optionalKey(
        Schema.Struct({
          style: Schema.optionalKey(Schema.Literal('classic')),
          uppercase: Schema.optionalKey(Schema.Boolean),
          monospace: Schema.optionalKey(Schema.Boolean),
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'The banner text shown in the room.' }),
          ),
          segments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                attrId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The `id` of the attribute entry in the banner configuration.',
                  }),
                ),
                text: Schema.optionalKey(Schema.String),
              }),
            ).annotate({
              description:
                'One entry per attribute shown in the banner of an ABAC-managed room. Empty for a banner from the non-ABAC banner list.',
            }),
          ),
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The banner background color, in `#RRGGBB` format.',
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({ description: 'The banner text color, in `#RRGGBB` format.' }),
          ),
        }).annotate({
          description:
            'The classification banner that applies to the room. Present only when a configured banner applies. Contains the resolved banner only, not the banner configuration.',
        }),
      ),
      abacRequiredAttributes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Attribute keys required in every ABAC room. Present only while ABAC enforcement across all workspace rooms is on.',
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsGetDiscussionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomName: Schema.optionalKey(Schema.String),
      roomId: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      discussions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            topic: Schema.optionalKey(Schema.String),
            prid: Schema.optionalKey(Schema.String),
            encrypted: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            ts: Schema.optionalKey(Schema.String),
            ro: Schema.optionalKey(Schema.Boolean),
            default: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                rid: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                _updatedAt: Schema.optionalKey(Schema.String),
                urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                md: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            lm: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ updatedSince: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      update: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            usernames: Schema.optionalKey(Schema.Array(Schema.String)),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            _updatedAt: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            default: Schema.optionalKey(Schema.Boolean),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                t: Schema.optionalKey(Schema.String),
                rid: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                alias: Schema.optionalKey(Schema.NullOr(Schema.String)),
                attachments: Schema.optionalKey(Schema.Array(AttachmentSchema)),
                file: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    type: Schema.optionalKey(Schema.String),
                  }),
                ),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                groupable: Schema.optionalKey(Schema.Boolean),
                drid: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
                urls: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      url: Schema.optionalKey(Schema.String),
                      meta: Schema.optionalKey(Schema.Struct({})),
                    }),
                  ),
                ),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                md: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            lm: Schema.optionalKey(Schema.String),
            uids: Schema.optionalKey(Schema.Array(Schema.String)),
            ro: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      remove: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RoomsJoinHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          roomId: Schema.String.annotate({
            description: 'The ID of the room to join. Provide either `roomId` or `roomName`.',
            jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
          }),
          joinCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              jsonSchemaExamples: ['1234'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['roomId', 'joinCode'].includes(key)),
        ),
      ),
      Schema.StructWithRest(
        Schema.Struct({
          roomName: Schema.String.annotate({
            description: 'The name of the room to join. Provide either `roomId` or `roomName`.',
            jsonSchemaExamples: ['general'],
          }),
          joinCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              jsonSchemaExamples: ['1234'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['roomName', 'joinCode'].includes(key)),
        ),
      ),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      room: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RoomsLeaveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The room ID that you want to leave.',
          jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RoomsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'The room ID that you want to delete.',
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RoomsFavoriteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
      }),
      favorite: Schema.Boolean.annotate({
        description: 'A boolean to mark the room as favourite or not.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1RoomsAutocompleteAvailableForTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsAutocompleteChannelAndPrivateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ selector: Schema.String.annotate({ jsonSchemaExamples: ['{"name":"ran"}'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsAutocompleteAdminRoomsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ selector: Schema.String.annotate({ jsonSchemaExamples: ['{"name":"ran"}'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsAdminRoomsGetRoomHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      fname: Schema.optionalKey(Schema.String),
      t: Schema.optionalKey(Schema.String),
      msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      u: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
      ro: Schema.optionalKey(Schema.Boolean),
      default: Schema.optionalKey(Schema.Boolean),
      customFields: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The custom fields set on the room.' }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RoomsSaveRoomSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({ description: 'The room ID.' }),
      roomName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the room.' }),
      ),
      roomDescription: Schema.optionalKey(
        Schema.String.annotate({ description: 'The description of the room.' }),
      ),
      roomAvatar: Schema.optionalKey(Schema.String.annotate({ description: 'The base64 image.' })),
      featured: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the room is featured or not.' }),
      ),
      roomTopic: Schema.optionalKey(
        Schema.String.annotate({ description: 'The topic of the room.' }),
      ),
      roomAnnouncement: Schema.optionalKey(
        Schema.String.annotate({ description: 'The announcement of the room.' }),
      ),
      roomCustomFields: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'An object of the custom fields of the room.' }),
      ),
      roomType: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
        }),
      ),
      readOnly: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the room is read-only or not.' }),
      ),
      reactWhenReadOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether users can react when the room is read-only.',
        }),
      ),
      systemMessages: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The system messages that the room supports.',
        }),
      ),
      default: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the room is the default room or not.' }),
      ),
      joinCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'The join code of the room.' }),
      ),
      streamingOptions: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The streaming options of the room.' }),
      ),
      retentionEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether retention is enabled for the room or not.',
        }),
      ),
      retentionMaxAge: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The maximum age (in days) of messages to be retained in the room.',
        }),
      ),
      retentionExcludePinned: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to exclude pinned messages from retention or not.',
        }),
      ),
      retentionFilesOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to retain only files in the room or not.',
        }),
      ),
      retentionIgnoreThreads: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to ignore threads when retaining messages or not.',
        }),
      ),
      retentionOverrideGlobal: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to override the global retention settings for the room or not.',
        }),
      ),
      encrypted: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the room is encrypted or not.' }),
      ),
      favorite: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
        }),
      ),
      sidepanel: Schema.optionalKey(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['["discussions", "channels"]'] }),
            ).annotate({ description: 'The options are `discussions` and `channels`.' }),
          ),
        }).annotate({
          description: "List the team's channels or discussions to be displayed in the sidepanel.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsNameExistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ roomName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      exists: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RoomsChangeArchivationStateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({ description: 'The room Id.' }),
      action: Schema.String.annotate({
        description: 'It can either be archive or otherwise unarchived.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RoomsExportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({ description: 'The room ID.' }),
      type: Schema.String.annotate({
        description:
          'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
      }),
      dateFrom: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
        }),
      ),
      dateTo: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
        }),
      ),
      format: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
        }),
      ),
      toUsers: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
        }),
      ),
      toEmails: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
        }),
      ),
      messages: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
        }),
      ),
      subject: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The subject of the email. It is required if `type` is `email`. ',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RoomsMuteUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
        jsonSchemaExamples: ['CkCPNfjfhiwWLqC'],
      }),
      roomId: Schema.String.annotate({
        description: 'The room ID.',
        jsonSchemaExamples: ['JZ8Y2dLfYhsg323Rf'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RoomsUnmuteUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        description:
          'The user that you want to unmute. Alternatively, use the `username` parameter.',
        jsonSchemaExamples: ['CkCPNfjfhiwWLqC'],
      }),
      roomId: Schema.String.annotate({
        description: 'The room ID.',
        jsonSchemaExamples: ['JZ8Y2dLfYhsg323Rf'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RoomsCreateDiscussionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      prid: Schema.String.annotate({ description: 'Parent room ID of the discussion.' }),
      t_name: Schema.String.annotate({ description: 'Discussion name.' }),
      users: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
        }),
      ),
      pmid: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Parent message ID (if the discussion comes from a message).',
        }),
      ),
      reply: Schema.optionalKey(
        Schema.String.annotate({ description: 'The reply of the discussion.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      discussion: Schema.optionalKey(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          topic: Schema.optionalKey(Schema.String),
          prid: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          _id: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ jsonSchemaExamples: ['6630e42b72f069422b1022c1'] }),
      startingFromId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      files: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            userId: Schema.optionalKey(Schema.String),
            store: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            identify: Schema.optionalKey(
              Schema.Struct({
                format: Schema.optionalKey(Schema.String),
                size: Schema.optionalKey(
                  Schema.Struct({
                    width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              }),
            ),
            complete: Schema.optionalKey(Schema.Boolean),
            etag: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
            progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            token: Schema.optionalKey(Schema.String),
            uploadedAt: Schema.optionalKey(Schema.String),
            uploading: Schema.optionalKey(Schema.Boolean),
            url: Schema.optionalKey(Schema.String),
            typeGroup: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1AuditRoomsMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ jsonSchemaExamples: ['66cd971f6fcbb8e8b3cf8e69'] }),
      filter: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      members: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsMembersOrderedByRoleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ jsonSchemaExamples: ['66cd971f6fcbb8e8b3cf8e69'] }),
      roomName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test-team'] })),
      filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      members: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1TeamsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The team name.' }),
      type: Schema.Literals([0, 1]).annotate({
        description:
          'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
      }),
      members: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The user IDs to add to the team when it is created.',
        }),
      ),
      room: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "The ID of an existing room to use as the team's main room.",
            }),
          ),
          readOnly: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      sidepanel: Schema.optionalKey(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['["discussions", "channels"]'] }),
            ).annotate({ description: 'The options are `discussions` and `channels`.' }),
          ),
        }).annotate({
          description: "List the team's channels or discussions to be displayed in the sidepanel.",
        }),
      ),
      owner: Schema.optionalKey(
        Schema.String.annotate({ description: 'Set the owner of the team.' }),
      ),
      abacAttributes: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
          description:
            'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
          jsonSchemaExamples: [{ clearance: ['secret'] }],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      team: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          createdAt: Schema.optionalKey(Schema.String),
          createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
          roomId: Schema.optionalKey(Schema.String),
        }),
      ),
      skippedMembers: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "Usernames of the requested members who were not added because they do not meet the team's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1TeamsListAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      teams: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            createdAt: Schema.optionalKey(Schema.String),
            createdBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            roomId: Schema.optionalKey(Schema.String),
            rooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            numberOfUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1TeamsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.Unknown),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      teams: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            createdAt: Schema.optionalKey(Schema.String),
            createdBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            roomId: Schema.optionalKey(Schema.String),
            rooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            numberOfUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1TeamsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.optionalKey(Schema.String),
      teamName: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamInfo: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          createdAt: Schema.optionalKey(Schema.String),
          createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
          roomId: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1TeamsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({ description: 'The team ID.' }),
      data: Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }).annotate({ description: 'The new team name and type (0 - public, 1 - private).' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1TeamsAddMembersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({
        description:
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      }),
      members: Schema.Array(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
            }),
          ),
        }),
      ).annotate({ description: 'The users (IDs and roles) to add to the team.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1TeamsUpdateMemberHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({
        description:
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      }),
      member: Schema.Struct({
        userId: Schema.optionalKey(Schema.String.annotate({ description: 'Enter the user ID.' })),
        roles: Schema.optionalKey(
          Schema.Array(Schema.Unknown).annotate({
            description:
              "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
          }),
        ),
      }).annotate({ description: 'The users (IDs and roles) to add or update in the team.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1TeamsMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamName: Schema.optionalKey(Schema.String),
      teamId: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      members: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            user: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
                settings: Schema.optionalKey(
                  Schema.Struct({
                    preferences: Schema.optionalKey(
                      Schema.Struct({ themeAppearence: Schema.optionalKey(Schema.String) }),
                    ),
                    profile: Schema.optionalKey(Schema.Struct({})),
                  }),
                ),
              }),
            ),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
            createdBy: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            createdAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1TeamsLeaveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({
        description:
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      }),
      rooms: Schema.Array(Schema.String).annotate({
        description: 'The team room IDs to remove the user from.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1TeamsRemoveMemberHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({
        description:
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      }),
      userId: Schema.String.annotate({ description: 'The user ID to remove from the team.' }),
      rooms: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The rooms (IDs) from which the user should be removed.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1TeamsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter the team name. This parameter is required if `teamId` is not provided.',
        }),
      ),
      teamId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter the team ID. This parameter is required if `teamName` is not provided.',
        }),
      ),
      roomsToRemove: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['8dugqGhuRvCBLdZft'] }),
        ).annotate({ description: 'The room IDs to delete along with the team.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1TeamsAutocompleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      teams: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            teamId: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1TeamsConvertToChannelHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({
        description: 'The team ID that you want to convert to a channel.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1TeamsAddRoomsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({
        description:
          "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      }),
      rooms: Schema.Array(Schema.String).annotate({
        description: 'The IDs of the rooms to be added to the team.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rooms: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            customFields: Schema.optionalKey(Schema.Struct({})),
            description: Schema.optionalKey(Schema.String),
            broadcast: Schema.optionalKey(Schema.Boolean),
            encrypted: Schema.optionalKey(Schema.Boolean),
            federated: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            ts: Schema.optionalKey(Schema.String),
            ro: Schema.optionalKey(Schema.Boolean),
            default: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
            lm: Schema.optionalKey(Schema.String),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                t: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                groupable: Schema.optionalKey(Schema.Boolean),
                blocks: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      blockId: Schema.optionalKey(Schema.String),
                      callId: Schema.optionalKey(Schema.String),
                      appId: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                rid: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
                urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              }),
            ),
            teamId: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1TeamsRemoveRoomHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter the team name. This parameter is required if `teamId` is not provided.',
          jsonSchemaExamples: ['team01'],
        }),
      ),
      teamId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter the team ID. This parameter is required if `teamName` is not provided.',
          jsonSchemaExamples: ['d8eiFT9fIwfs'],
        }),
      ),
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The room ID to be removed from the team.',
          jsonSchemaExamples: ['8dugqGhuRvCBLdZft'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      room: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.Struct({})),
          description: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          federated: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lm: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              t: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              groupable: Schema.optionalKey(Schema.Boolean),
              blocks: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    blockId: Schema.optionalKey(Schema.String),
                    callId: Schema.optionalKey(Schema.String),
                    appId: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              rid: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1TeamsUpdateRoomHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The room ID that you want to update.' }),
      isDefault: Schema.Boolean.annotate({
        description: 'Sets the room as auto-join (true) or not (false).',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      room: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(Schema.Struct({})),
          description: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          federated: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          lm: Schema.optionalKey(Schema.String),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              t: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              groupable: Schema.optionalKey(Schema.Boolean),
              blocks: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    blockId: Schema.optionalKey(Schema.String),
                    callId: Schema.optionalKey(Schema.String),
                    appId: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              rid: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          teamId: Schema.optionalKey(Schema.String),
          teamDefault: Schema.optionalKey(Schema.Boolean),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1TeamsListRoomsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.optionalKey(Schema.String),
      teamName: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rooms: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            customFields: Schema.optionalKey(Schema.Struct({})),
            description: Schema.optionalKey(Schema.String),
            broadcast: Schema.optionalKey(Schema.Boolean),
            encrypted: Schema.optionalKey(Schema.Boolean),
            federated: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            ts: Schema.optionalKey(Schema.String),
            ro: Schema.optionalKey(Schema.Boolean),
            default: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
            lm: Schema.optionalKey(Schema.String),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                t: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                groupable: Schema.optionalKey(Schema.Boolean),
                blocks: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      blockId: Schema.optionalKey(Schema.String),
                      callId: Schema.optionalKey(Schema.String),
                      appId: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                rid: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
                urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              }),
            ),
            teamId: Schema.optionalKey(Schema.String),
            teamDefault: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1TeamsListRoomsOfUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamName: Schema.optionalKey(Schema.String),
      teamId: Schema.optionalKey(Schema.String),
      userId: Schema.String,
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      rooms: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            customFields: Schema.optionalKey(Schema.Struct({})),
            description: Schema.optionalKey(Schema.String),
            broadcast: Schema.optionalKey(Schema.Boolean),
            encrypted: Schema.optionalKey(Schema.Boolean),
            federated: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            ts: Schema.optionalKey(Schema.String),
            ro: Schema.optionalKey(Schema.Boolean),
            default: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
            lm: Schema.optionalKey(Schema.String),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                t: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                groupable: Schema.optionalKey(Schema.Boolean),
                blocks: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      blockId: Schema.optionalKey(Schema.String),
                      callId: Schema.optionalKey(Schema.String),
                      appId: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                rid: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
                urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              }),
            ),
            teamId: Schema.optionalKey(Schema.String),
            teamDefault: Schema.optionalKey(Schema.Boolean),
            isLastOwner: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1TeamsListChildrenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamName: Schema.optionalKey(Schema.String),
      teamId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      filter: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      roomId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['66c82d78237405fc05fc1eef'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
            topic: Schema.optionalKey(Schema.String),
            broadcast: Schema.optionalKey(Schema.Boolean),
            encrypted: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            ts: Schema.optionalKey(Schema.String),
            ro: Schema.optionalKey(Schema.Boolean),
            default: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
            teamId: Schema.optionalKey(Schema.String),
            teamMain: Schema.optionalKey(Schema.Boolean),
            lastMessage: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                rid: Schema.optionalKey(Schema.String),
                msg: Schema.optionalKey(Schema.String),
                ts: Schema.optionalKey(Schema.String),
                u: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                  }),
                ),
                _updatedAt: Schema.optionalKey(Schema.String),
                urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                md: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            value: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            lm: Schema.optionalKey(Schema.String),
            customFields: Schema.optionalKey(Schema.Struct({})),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1GroupsOnlineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ _id: Schema.String.annotate({ jsonSchemaExamples: ['5HmCfpoB7jp2uibTC'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      online: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1GroupsGetIntegrationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ jsonSchemaExamples: ['6731de043b74d3c57d334d0c'] }),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      integrations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            enabled: Schema.optionalKey(Schema.Boolean),
            username: Schema.optionalKey(Schema.String),
            alias: Schema.optionalKey(Schema.String),
            avatar: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            triggerWords: Schema.optionalKey(Schema.Array(Schema.String)),
            urls: Schema.optionalKey(Schema.Array(Schema.String)),
            token: Schema.optionalKey(Schema.String),
            script: Schema.optionalKey(Schema.String),
            scriptEnabled: Schema.optionalKey(Schema.Boolean),
            impersonateUser: Schema.optionalKey(Schema.Boolean),
            scriptCompiled: Schema.optionalKey(Schema.String),
            scriptError: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            userId: Schema.optionalKey(Schema.String),
            channel: Schema.optionalKey(Schema.Array(Schema.String)),
            _createdAt: Schema.optionalKey(Schema.String),
            _createdBy: Schema.optionalKey(
              Schema.Struct({
                username: Schema.optionalKey(Schema.String),
                _id: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsAddAllHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      }),
      activeUsersOnly: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Add only active users to the room.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsAddLeaderHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: "The groups's (private channel) ID.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      userId: Schema.String.annotate({
        description: "The user's ID.",
        jsonSchemaExamples: ['oCHkav5Zf6vmpu2W2'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1GroupsAddModeratorHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: "The groups's (private channel) ID.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      userId: Schema.String.annotate({
        description: "The user's ID.",
        jsonSchemaExamples: ['nSYqWzZ4GsKTX4dyK'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1GroupsAddOwnerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: "Enter the group's (private channel) ID.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      userId: Schema.String.annotate({
        description: "Enter the user's ID.",
        jsonSchemaExamples: ['nSYqWzZ4GsKTX4dyK'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1GroupsArchiveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1GroupsCloseHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1GroupsCountersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
      userId: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      joined: Schema.optionalKey(Schema.Boolean),
      members: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      unreads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      unreadsFrom: Schema.optionalKey(Schema.String),
      msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      latest: Schema.optionalKey(Schema.String),
      userMentions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the new private group.',
        jsonSchemaExamples: ['groupname'],
      }),
      readOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set if the private channel is read-only or not. The default value is false.',
          jsonSchemaExamples: [false],
        }),
      ),
      members: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['rocket.cat'] })).annotate({
          description: 'The users to add to the private channel when it is created.',
        }),
      ),
      excludeSelf: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
          jsonSchemaExamples: [false],
        }),
      ),
      customFields: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
        }),
      ),
      abacAttributes: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
          description:
            'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
          jsonSchemaExamples: [{ clearance: ['secret'] }],
        }),
      ),
      extraData: Schema.optionalKey(
        Schema.Struct({
          broadcast: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the group should be a broadcast group. False by default.',
            }),
          ),
          encrypted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
            }),
          ),
          teamId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
            }),
          ),
          xmppFederated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
              jsonSchemaExamples: [true],
            }),
          ),
        }).annotate({
          description:
            'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          abacAttributes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(Schema.String),
                values: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ).annotate({
              description:
                "The room's ABAC attributes. Returned when the private channel was created with `abacAttributes`.",
            }),
          ),
          xmppFederation: Schema.optionalKey(XmppFederationSchema),
        }),
      ),
      skippedMembers: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "Usernames of the requested members who were not added because they do not meet the room's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
        }),
      ),
      roomName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter the room name. This parameter is required if no `roomId` is provided.',
          jsonSchemaExamples: ['private-abc'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1GroupsHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String,
      latest: Schema.optionalKey(Schema.String),
      oldest: Schema.optionalKey(Schema.String),
      inclusive: Schema.optionalKey(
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
      unreads: Schema.optionalKey(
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
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            groupable: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1GroupsInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          customFields: Schema.optionalKey(Schema.Struct({})),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          default: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsInviteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
        }),
      ),
      roomName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The group name. This parameter is required if no `roomId` is provided.',
          jsonSchemaExamples: ['private-abc'],
        }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
          jsonSchemaExamples: ['nSYqWzZ4GsKTX4dyK'],
        }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
          jsonSchemaExamples: ['john.doe'],
        }),
      ),
      userIds: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
          jsonSchemaExamples: [['nSYqWzZ4GsKTX4dyK', 'SYqWzZ4Gsasdfgh']],
        }),
      ),
      usernames: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
          jsonSchemaExamples: [['john.doe', 'jane.doe']],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          _updatedAt: Schema.optionalKey(Schema.String),
          lm: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsKickHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'Enter the private room ID from which you want to remove the user.',
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      userId: Schema.String.annotate({
        description: 'Enter the user ID that you want to remove.',
        jsonSchemaExamples: ['nSYqWzZ4GsKTX4dyK'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsLeaveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The group ID that you want to leave.',
          jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1GroupsListAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      groups: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            customFields: Schema.optionalKey(
              Schema.Struct({ companyId: Schema.optionalKey(Schema.String) }),
            ),
            ts: Schema.optionalKey(Schema.String),
            ro: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1GroupsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      groups: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
            ts: Schema.optionalKey(Schema.String),
            ro: Schema.optionalKey(Schema.Boolean),
            sysMes: Schema.optionalKey(Schema.Boolean),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1GroupsMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Unknown),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      members: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1GroupsMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Unknown),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      mentionIds: Schema.optionalKey(Schema.String),
      starredIds: Schema.optionalKey(Schema.String),
      pinned: Schema.optionalKey(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            msg: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            reactions: Schema.optionalKey(
              Schema.Struct({
                ':frowning2:': Schema.optionalKey(
                  Schema.Struct({ usernames: Schema.optionalKey(Schema.Array(Schema.String)) }),
                ),
              }),
            ),
            mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            starred: Schema.optionalKey(Schema.Struct({ _id: Schema.optionalKey(Schema.String) })),
            t: Schema.optionalKey(Schema.String),
            groupable: Schema.optionalKey(Schema.Boolean),
            attachments: Schema.optionalKey(Schema.Array(AttachmentSchema)),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1GroupsModeratorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.optionalKey(Schema.String),
      roomName: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      moderators: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsOpenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1GroupsRemoveLeaderHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      userId: Schema.String.annotate({
        description: 'The user ID.',
        jsonSchemaExamples: ['oCHkav5Zf6vmpu2W2'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1GroupsRemoveModeratorHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      userId: Schema.String.annotate({
        description:
          'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
        jsonSchemaExamples: ['oCHkav5Zf6vmpu2W2'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1GroupsRemoveOwnerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      userId: Schema.String.annotate({
        description: 'The ID of the user to be removed as owner ',
        jsonSchemaExamples: ['oCHkav5Zf6vmpu2W2'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1GroupsRenameHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      name: Schema.String.annotate({
        description:
          'The new name of the private group. It can not be the same as another or the existing name.',
        jsonSchemaExamples: ['newname'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsSetAnnouncementHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      announcement: Schema.String.annotate({
        description: 'The announcement to set for the private group.',
        jsonSchemaExamples: ['Test announcement'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      announcement: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsSetCustomFieldsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['euzoT67Gx6nXcn66M'],
      }),
      customFields: Schema.Struct({}).annotate({
        description: 'The custom fields to set for the private group.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sidepanel: Schema.optionalKey(
            Schema.Struct({ items: Schema.optionalKey(Schema.Array(Schema.String)) }),
          ),
          teamId: Schema.optionalKey(Schema.String),
          teamMain: Schema.optionalKey(Schema.Boolean),
          rolePrioritiesCreated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lastMessage: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              rid: Schema.optionalKey(Schema.String),
              msg: Schema.optionalKey(Schema.String),
              ts: Schema.optionalKey(Schema.String),
              u: Schema.optionalKey(
                Schema.Struct({
                  _id: Schema.optionalKey(Schema.String),
                  username: Schema.optionalKey(Schema.String),
                  name: Schema.optionalKey(Schema.String),
                }),
              ),
              _updatedAt: Schema.optionalKey(Schema.String),
              urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              md: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    value: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: Schema.optionalKey(Schema.String),
          encrypted: Schema.optionalKey(Schema.Boolean),
          e2eKeyId: Schema.optionalKey(Schema.String),
          retention: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(Schema.Boolean),
              overrideGlobal: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          announcement: Schema.optionalKey(Schema.String),
          announcementDetails: Schema.optionalKey(Schema.String),
          customFields: Schema.optionalKey(
            Schema.Struct({ company: Schema.optionalKey(Schema.String) }),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsSetDescriptionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      description: Schema.String.annotate({
        description: 'Enter a description for the private channel.',
        jsonSchemaExamples: ['Test description'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsSetPurposeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The private group ID.' }),
      purpose: Schema.String.annotate({ description: 'The group purpose' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      purpose: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsSetReadOnlyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['ByehQjC44FwMei5LbX'],
      }),
      readOnly: Schema.Boolean.annotate({
        description: 'Boolean to represent the group read-only status',
        jsonSchemaExamples: [true],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          joinCodeRequired: Schema.optionalKey(Schema.Boolean),
          muted: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsSetTopicHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
      topic: Schema.String.annotate({
        description: "Enter the group's topic.",
        jsonSchemaExamples: ['QA discussions'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic: Schema.optionalKey(Schema.String),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsSetTypeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description:
          "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      }),
      type: Schema.String.annotate({ description: 'Enter the group type.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          sysMes: Schema.optionalKey(Schema.Boolean),
          _updatedAt: Schema.optionalKey(Schema.String),
          usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          joinCodeRequired: Schema.optionalKey(Schema.Boolean),
          muted: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsUnarchiveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'The room ID that you want to unarchive.',
        jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1GroupsFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomName: Schema.optionalKey(Schema.String),
      roomId: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      typeGroup: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      files: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            store: Schema.optionalKey(Schema.String),
            complete: Schema.optionalKey(Schema.Boolean),
            uploading: Schema.optionalKey(Schema.Boolean),
            extension: Schema.optionalKey(Schema.String),
            progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            user: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            _updatedAt: Schema.optionalKey(Schema.String),
            instanceId: Schema.optionalKey(Schema.String),
            etag: Schema.optionalKey(Schema.String),
            path: Schema.optionalKey(Schema.String),
            token: Schema.optionalKey(Schema.String),
            uploadedAt: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsSetEncryptedHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      encrypted: Schema.Boolean.annotate({ description: 'Whether or not to encrypt the room.' }),
      roomId: Schema.String.annotate({
        description:
          'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          fname: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          broadcast: Schema.optionalKey(Schema.Boolean),
          encrypted: Schema.optionalKey(Schema.Boolean),
          teamMain: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          t: Schema.optionalKey(Schema.String),
          msgs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          usersCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          ts: Schema.optionalKey(Schema.String),
          ro: Schema.optionalKey(Schema.Boolean),
          teamId: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1GroupsConvertToTeamHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({
        description: 'Enter the private channel that you want to convert to a private team.',
        jsonSchemaExamples: ['JZ8Y2dLfYhsg323Rf'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      team: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          createdAt: Schema.optionalKey(Schema.String),
          createdBy: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
          roomId: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1GroupsRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ jsonSchemaExamples: ['67ade8ef57422a89b02e2ce3'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      roles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            rid: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
            _id: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1DirectoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      workspace: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            createdAt: Schema.optionalKey(Schema.String),
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  address: Schema.optionalKey(Schema.String),
                  verified: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
            name: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            avatarETag: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RoomsOpenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ description: 'The ID of the room to open.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1RoomsHideHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1FindOrCreateInviteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({
        description: 'The room ID that the invite is being created for.',
      }),
      days: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of days that the invite will be valid for. Send `0` for unlimited.',
      }),
      maxUses: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of times that the invite can be used. Send `0` for unlimited.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        maxUses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rid: Schema.optionalKey(Schema.String),
        userId: Schema.optionalKey(Schema.String),
        createdAt: Schema.optionalKey(Schema.String),
        expires: Schema.optionalKey(Schema.NullOr(Schema.String)),
        uses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        _updatedAt: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const getApiV1RoomsRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({ jsonSchemaExamples: ['658282732dd9f928ad989e98'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      roles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            rid: Schema.optionalKey(Schema.String),
            u: Schema.optionalKey(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
            roles: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsIsMemberHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String, userId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      isMember: Schema.optionalKey(Schema.Boolean),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
      selector: Schema.String.annotate({ jsonSchemaExamples: ['{"name":"api"}'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            fname: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RoomsMediaRidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({ jsonSchemaExamples: ['674eca3e43725ce31dd9a2e8'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'The file to upload.' }),
      content: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON-encoded object containing additional metadata for the uploaded file.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1RoomsMediaConfirmRidFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.String.annotate({ jsonSchemaExamples: ['66cd971f6fcbb8e8b3cf8e69'] }),
      fileId: Schema.String.annotate({ jsonSchemaExamples: ['69424442ddfe6ceaf280f93f'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Enter a file description.',
          jsonSchemaExamples: ['file description'],
        }),
      ),
      fileName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Overrides the file name stored during upload.',
          jsonSchemaExamples: ['renamed-file.jpg'],
        }),
      ),
      fileContent: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Overrides the file content stored during upload.',
        }),
      ),
      emoji: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The emoji you enter will be displayed as the avatar when the message is sent.',
          jsonSchemaExamples: [':one:'],
        }),
      ),
      groupable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether or not multiple messages can be grouped.',
        }),
      ),
      msg: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Enter a message to be sent with the file.',
          jsonSchemaExamples: ['hello world'],
        }),
      ),
      tmid: Schema.optionalKey(
        Schema.String.annotate({
          description: 'If you want to send the file to a thread, enter the thread ID here.',
          jsonSchemaExamples: ['ZSnsznbWKqppnRny5'],
        }),
      ),
      avatar: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
          jsonSchemaExamples: ['https://picsum.photos/200'],
        }),
      ),
      alias: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
          jsonSchemaExamples: ['test user'],
        }),
      ),
      customFields: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
          jsonSchemaExamples: ['{\\"priority\\": \\"low\\"}'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          rid: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(Schema.String),
          msg: Schema.optionalKey(Schema.String),
          file: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              type: Schema.optionalKey(Schema.String),
              size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              format: Schema.optionalKey(Schema.String),
            }),
          ),
          files: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                type: Schema.optionalKey(Schema.String),
                size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                format: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          attachments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.optionalKey(Schema.String),
                title_link: Schema.optionalKey(Schema.String),
                title_link_download: Schema.optionalKey(Schema.Boolean),
                image_dimensions: Schema.optionalKey(
                  Schema.Struct({
                    width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
                image_preview: Schema.optionalKey(Schema.String),
                image_url: Schema.optionalKey(Schema.String),
                image_type: Schema.optionalKey(Schema.String),
                image_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                type: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          u: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              username: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          _updatedAt: Schema.optionalKey(Schema.String),
          urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1UploadsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fileId: Schema.String.annotate({
        description:
          "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
        jsonSchemaExamples: ['699e6b8a8eddae7c5eaed9c3'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      deletedFiles: Schema.optionalKey(Schema.Array(Schema.String)),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1ListInvitesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        _id: Schema.optionalKey(Schema.String),
        days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        maxUses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        rid: Schema.optionalKey(Schema.String),
        userId: Schema.optionalKey(Schema.String),
        createdAt: Schema.optionalKey(Schema.String),
        expires: Schema.optionalKey(Schema.NullOr(Schema.String)),
        uses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        _updatedAt: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export const deleteApiV1RemoveInviteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1UseInviteTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String.annotate({ description: 'The invite token to use.' }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      room: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          topic: Schema.optionalKey(Schema.String),
        }).annotate({ description: 'The room information.' }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1AbacRoomsRidAttributesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      attributes: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
          description:
            'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
          jsonSchemaExamples: [{ department: ['navControl'] }],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const deleteApiV1AbacRoomsRidAttributesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const putApiV1AbacRoomsRidAttributesKeyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ values: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1AbacRoomsRidAttributesKeyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ values: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const deleteApiV1AbacRoomsRidAttributesKeyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1AbacAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      key: Schema.optionalKey(Schema.String),
      values: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      attributes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            values: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const postApiV1AbacAttributesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      values: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1AbacUsersSyncHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      usernames: Schema.optionalKey(Schema.Array(Schema.String)),
      ids: Schema.optionalKey(Schema.Array(Schema.String)),
      emails: Schema.optionalKey(Schema.Array(Schema.String)),
      ldapIds: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1AbacAttributesIdHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      key: Schema.optionalKey(Schema.String),
      values: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
})

export const putApiV1AbacAttributesIdHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.String.annotate({ jsonSchemaExamples: ['my_department'] }),
      values: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['eng', 'sales']] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const deleteApiV1AbacAttributesIdHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1AbacAttributesKeyIsInUseHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      inUse: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1AbacAttributesListKeysHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(Schema.String),
            label: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1AbacAttributesListAssignableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ rid: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      attributes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(Schema.String),
            values: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      requiredKeys: Schema.optionalKey(Schema.Array(Schema.String)),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1AbacRoomsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      filterType: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      rooms: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(Schema.String),
            abacAttributes: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  key: Schema.optionalKey(Schema.String),
                  values: Schema.optionalKey(Schema.Array(Schema.String)),
                }),
              ),
            ),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const postApiV1AbacRoomsEvaluateMembershipHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      members: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
          jsonSchemaExamples: [['jane.doe', 'john.roe']],
        }),
      ),
      excludeSelf: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
        jsonSchemaExamples: [false],
      }),
      rid: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
          jsonSchemaExamples: ['64f0a1c2b3d4e5f6a7b8c9d0'],
        }),
      ),
      attributes: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
        description:
          'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
        jsonSchemaExamples: [{ clearance: ['secret'] }],
      }),
      filter: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Existing room form only. Text to search members by. Matches the username or the name.',
          jsonSchemaExamples: ['jane'],
        }),
      ),
      group: Schema.optionalKey(
        Schema.Literals(['loses', 'retains']).annotate({
          description:
            'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
          jsonSchemaExamples: ['loses'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
          jsonSchemaExamples: [{ _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' }],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      compliant: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ).annotate({ description: 'New room form. Users who would be added.' }),
      ),
      nonCompliant: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ).annotate({ description: 'New room form. Users who would be skipped.' }),
      ),
      inconclusive: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ).annotate({ description: 'New room form. Users whose access could not be decided.' }),
      ),
      creator: Schema.optionalKey(
        Schema.Literals(['compliant', 'nonCompliant', 'inconclusive']).annotate({
          description: "New room form. The caller's verdict.",
        }),
      ),
      members: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            verdict: Schema.optionalKey(
              Schema.Literals(['compliant', 'nonCompliant', 'inconclusive']),
            ),
            roles: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "The member's room roles, for example `owner`. Omitted for members without a room role.",
              }),
            ),
          }),
        ).annotate({ description: 'Existing room form. The evaluated members on this page.' }),
      ),
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Existing room form. Number of members returned on this page.',
        }),
      ),
      checked: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Existing room form. Number of members checked to build this page.',
        }),
      ),
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Existing room form. Total number of room members, when known.',
        }),
      ),
      next: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'Existing room form. Cursor to pass as `after` for the next page. Absent on the last page.',
        }),
      ),
      editor: Schema.optionalKey(
        Schema.Literals(['compliant', 'nonCompliant', 'inconclusive']).annotate({
          description:
            "Existing room form, first page only. The caller's verdict when the caller is a room member.",
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1AbacAuditHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(Schema.String),
      end: Schema.optionalKey(Schema.String),
      actor: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      events: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            ts: Schema.optionalKey(Schema.String),
            t: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The event type, for example `abac.membership.evaluated`, `abac.attribute.changed`, `abac.object.attribute.changed` or `abac.action.performed`.',
              }),
            ),
            actor: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(Schema.String),
                _id: Schema.optionalKey(Schema.String),
                username: Schema.optionalKey(Schema.String),
                ip: Schema.optionalKey(Schema.String),
                useragent: Schema.optionalKey(Schema.String),
              }),
            ),
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  key: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.Unknown),
                }),
              ).annotate({
                description:
                  'Event details as a list of key and value pairs. The keys depend on the event type.',
              }),
            ),
          }),
        ),
      ),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const getApiV1AbacPdpHealthHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      available: Schema.optionalKey(
        Schema.Literal(true).annotate({ description: 'Indicates whether the PDP is available.' }),
      ),
      message: Schema.optionalKey(Schema.String.annotate({ description: 'Health check message.' })),
      success: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates if the request was successful.' }),
      ),
    }),
  ),
})

export const getApiV1SubscriptionsGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2017-11-25T15:08:17.248Z'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      update: Schema.optionalKey(Schema.Array(SubscriptionSchema)),
      remove: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiV1SubscriptionsGetOneHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      roomId: Schema.String.annotate({ jsonSchemaExamples: ['ByehQjC44FwMeiLbX'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscription: Schema.optionalKey(SubscriptionSchema),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1SubscriptionsReadHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        roomId: Schema.String.annotate({
          description: 'The room ID.',
          jsonSchemaExamples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
        }),
        readThreads: Schema.optionalKey(Schema.Boolean),
      }),
      Schema.Struct({
        rid: Schema.String.annotate({
          description: 'The room ID.',
          jsonSchemaExamples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
        }),
        readThreads: Schema.optionalKey(Schema.Boolean),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1SubscriptionsUnreadHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ roomId: Schema.String.annotate({ description: 'The room ID.' }) }),
      Schema.Struct({
        firstUnreadMessage: Schema.StructWithRest(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String.annotate({ description: 'The message ID.' })),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => [' _id'].every((key) => key in input))),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})
