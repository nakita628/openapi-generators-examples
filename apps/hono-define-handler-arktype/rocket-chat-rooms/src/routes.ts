import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AttachmentSchema = type({
  'ts?': 'string',
  'title?': 'string',
  'title_link?': 'string',
  'title_link_download?': 'boolean',
  'image_dimensions?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
  'image_preview?': 'string',
  'image_url?': 'string',
  'image_type?': 'string',
  'image_size?': 'number.integer',
  'type?': 'string',
  'description?': 'string',
})

export type Attachment = typeof AttachmentSchema.infer

export const SubscriptionSchema = type({
  '_id?': 'string',
  'open?': 'boolean',
  'alert?': 'boolean',
  'unread?': 'number.integer',
  'userMentions?': 'number.integer',
  'groupMentions?': 'number.integer',
  'ts?': 'string',
  'rid?': 'string',
  'name?': 'string',
  'fname?': 'string | null',
  't?': 'string',
  'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
  '_updatedAt?': 'string',
  'ls?': 'string',
  'E2EKey?': 'string',
  'draft?': type('string').describe('The unfinished message draft for the room.'),
  'threadDrafts?': type({ '[string]': 'string' }).describe(
    "The unfinished thread reply drafts, keyed by the ID of each thread's main message.",
  ),
})

export type Subscription = typeof SubscriptionSchema.infer

export const XmppFederationSchema = type({
  'version?': type('number.integer').describe('The version of the XMPP federation data.'),
  'role?': type('string').describe(
    "The workspace's role for the room. Rooms created on this workspace have the `host-muc` role.",
  ),
  'muc?': type('string').describe(
    "The room's XMPP address, built as `<room name>@<MUC subdomain>.<XMPP domain>`.",
  ),
  'origin?': type('string').describe('The XMPP domain of the server that hosts the room.'),
}).describe(
  'XMPP federation details of a room created with `extraData.xmppFederated` set to `true`. Returned only for XMPP federated rooms.',
)

export type XmppFederation = typeof XmppFederationSchema.infer

export const OptionalRoomIdParamsSchema = type('string')
export const OptionalRoomNameParamsSchema = type('string')
export const RoomIdParamsSchema = type('string')
export const OptionalTeamIdParamsSchema = type('string')
export const OptionalTeamNameParamsSchema = type('string')
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamsSchema = type('unknown')
export const AuthTokenParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const FilterNameParamsSchema = type('string')
export const FilterTypeGroupParamsSchema = type('string')

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean' }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string' }),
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
      schema: type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the channel.'),
      'members?': type('string[]').describe(
        'An array of the users to be added to the channel when it is created.',
      ),
      'readOnly?': type('boolean').describe(
        'Set if the channel is read only or not. It is `false` by default.',
      ),
      'excludeSelf?': type('boolean').describe(
        'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
      ),
      'customFields?': type({}).describe(
        "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
      ),
      'extraData?': type({
        'broadcast?': type('boolean').describe('Whether the channel should be a broadcast room.'),
        'encrypted?': type('boolean').describe('Whether the channel should be encrypted.'),
        'teamId?': type('string').describe(
          'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
        ),
        'topic?': type('string').describe('The topic of the channel.'),
        'federated?': type('boolean').describe(
          'Whether the channel should be federated (Matrix federation).',
        ),
        '+': 'reject',
      }).describe(
        "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        '_updatedAt?': 'string',
        'customFields?': type({}),
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsAddAllHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's ID."),
      'activeUsersOnly?': type('boolean').describe(
        'Add only active users. It is `false` by default.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsAddLeaderHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The channel ID.'),
      userId: type('string').describe('The ID of the user to be made leader.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsAddModeratorHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The channel ID.'),
      userId: type('string').describe('The user ID that you want to set as the moderator.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsAddOwnerHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The channel ID.'),
      userId: type('string').describe('The user ID that you want to set as the channel owner.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1ChannelsAnonymousreadHandler = defineHandler({
  query: {
    '~standard': type({
      'roomId?': 'string',
      'roomName?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'messages?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'blocks?': type(
            type({
              'type?': 'string',
              'blockId?': 'string',
              'callId?': 'string',
              'appId?': 'string',
            }),
          ).array(),
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'rid?': 'string',
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          'attachments?': type(AttachmentSchema).array(),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsArchiveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The channel ID that you want to archive.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsCloseHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The channel ID that you want to close from your list.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1ChannelsCountersHandler = defineHandler({
  query: {
    '~standard': type({ 'roomId?': 'string', 'roomName?': 'string', 'userId?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'joined?': 'boolean',
      'members?': 'number.integer',
      'unreads?': 'number.integer',
      'unreadsFrom?': 'string',
      'msgs?': 'number.integer',
      'latest?': 'string',
      'userMentions?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe(
        'Enter the room ID. This parameter is required if no `roomName` is provided.',
      ),
      'roomName?': type('string').describe(
        'Enter the room name. This parameter is required if no `roomId` is provided.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1ChannelsFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'roomId?': 'string',
      'roomName?': 'string',
      'sort?': 'unknown',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'typeGroup?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'files?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'size?': 'number.integer',
          'type?': 'string',
          'rid?': 'string',
          'userId?': 'string',
          'store?': 'string',
          '_updatedAt?': 'string',
          'identify?': type({
            'format?': 'string',
            'size?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
          }),
          'complete?': 'boolean',
          'etag?': 'string',
          'path?': 'string',
          'progress?': 'number.integer',
          'token?': 'string',
          'uploadedAt?': 'string',
          'uploading?': 'boolean',
          'url?': 'string',
          'typeGroup?': 'string',
          'user?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'roomId?': 'string',
      'roomName?': 'string',
      'sort?': 'unknown',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'latest?': 'string',
      'oldest?': 'string',
      'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showThreadMessages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unreads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'files?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'size?': 'number.integer',
          'type?': 'string',
          'rid?': 'string',
          'userId?': 'string',
          'store?': 'string',
          '_updatedAt?': 'string',
          'identify?': type({
            'format?': 'string',
            'size?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
          }),
          'complete?': 'boolean',
          'etag?': 'string',
          'path?': 'string',
          'progress?': 'number.integer',
          'token?': 'string',
          'uploadedAt?': 'string',
          'uploading?': 'boolean',
          'url?': 'string',
          'typeGroup?': 'string',
          'user?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsInfoHandler = defineHandler({
  query: { '~standard': type({ 'roomId?': 'string', 'roomName?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsInviteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe(
        "The channel's ID. This parameter is required if no `roomName` is provided.",
      ),
      'roomName?': type('string').describe(
        "The channel's name. This parameter is required if no `roomId` is provided.",
      ),
      'userId?': type('string').describe(
        'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
      ),
      'userIds?': type('string[]').describe(
        'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
      ),
      'username?': type('string').describe(
        'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
      ),
      'user?': type('string').describe(
        'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
      ),
      'usernames?': type('string[]').describe(
        'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'description?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'federated?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lm?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          't?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'blocks?': type(
            type({
              'type?': 'string',
              'blockId?': 'string',
              'callId?': 'string',
              'appId?': 'string',
            }),
          ).array(),
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'rid?': 'string',
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
        }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsJoinHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The channel ID.'),
      'joinCode?': type('string').describe(
        "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsKickHandler = defineHandler({
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's id"),
      userId: type('string').describe('The id of the user to be removed.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsLeaveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe('The channel ID that you want to leave.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsListJoinedHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'channels?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'description?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lm?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'msg?': 'string',
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'blockId?': 'string',
                'callId?': 'string',
                'appId?': 'string',
              }),
            ).array(),
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'rid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'topic?': 'string',
          'muted?': type(type({})).array(),
          'unmuted?': 'string[]',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsListHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'channels?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'topic?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'text?': type({ 'type?': 'string', 'text?': 'string' }),
                'blockId?': 'string',
                'appId?': 'string',
                'elements?': type(
                  type({ 'type?': 'string', 'text?': 'string', 'emoji?': 'boolean' }),
                ).array(),
              }),
            ).array(),
            'editedAt?': 'string',
            'editedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          }),
          'lm?': 'string',
          'description?': 'string',
          'federated?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsMembersHandler = defineHandler({
  query: {
    '~standard': type({
      'roomId?': 'string',
      'roomName?': 'string',
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': 'string',
      'sort?': 'unknown',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'members?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          '_updatedAt?': 'string',
          'name?': 'string',
          'nickname?': 'string',
          'avatarETag?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mentionIds?': 'string',
      'starredIds?': 'string',
      'pinned?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          'replies?': 'string[]',
          'tcount?': 'number.integer',
          'tlm?': 'string',
          'attachments?': type(AttachmentSchema).array(),
          'editedAt?': 'string',
          'editedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'reactions?': type({}),
          't?': 'string',
          '_hidden?': 'boolean',
          'parent?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsModeratorsHandler = defineHandler({
  query: { '~standard': type({ 'roomId?': 'string', 'roomName?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'moderators?': type(
        type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsOnlineHandler = defineHandler({
  query: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'online?': type(type({ '_id?': 'string', 'username?': 'string' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsOpenHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ roomId: type('string').describe("The channel's ID.") })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsRemoveLeaderHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's id"),
      userId: type('string').describe("The user's id"),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsRemoveModeratorHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's id"),
      userId: type('string').describe("The user's id"),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsRemoveOwnerHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's id"),
      userId: type('string').describe("The user's id"),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsRenameHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's ID."),
      name: type('string').describe(
        'The new name of the channel. It can not be the same as the current name.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsRolesHandler = defineHandler({
  query: { '~standard': type({ 'roomId?': 'string', 'roomName?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'roles?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'roles?': 'string[]',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsSetAnnouncementHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's id"),
      announcement: type('string').describe('The announcement to set for the channel.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'announcement?': 'string', 'success?': 'boolean' })['~standard'],
  },
})

export const postApiV1ChannelsSetCustomFieldsHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
      ),
      customFields: type({ 'organization?': 'string' }).describe(
        'The custom fields to set for the channel.',
      ),
      organization: 'unknown',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({ 'organization?': 'string' }),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
        'announcement?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsSetDefaultHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The channel ID.'),
      default: type('boolean').describe('Boolean of whether the room is default or not.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
        'default?': 'boolean',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsSetDescriptionHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The channel ID.'),
      description: type('string').describe('The description to set for the channel.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'description?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsSetJoinCodeHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's ID."),
      joinCode: type('string').describe(
        'The join code that will be required for any user to join this channel.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({ 'organization?': 'string' }),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
        'announcement?': 'string',
        'description?': 'string',
        'joinCodeRequired?': 'boolean',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsSetPurposeHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's id"),
      purpose: type('string').describe('The description to set for the channel.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'purpose?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsSetReadOnlyHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The channel ID.'),
      readOnly: type('boolean').describe('Boolean of whether the room is read-only or not.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsSetTopicHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's ID."),
      topic: type('string').describe("The channel's topic"),
    })['~standard'],
  },
  response: { '~standard': type({ 'topic?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChannelsSetTypeHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
      ),
      type: type('string').describe(
        "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsUnarchiveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe('The channel ID that you want to unarchive.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1ChannelsGetAllUserMentionsByChannelHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'mentions?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(
            type({ '_id?': 'string', 'username?': 'string', 'name?': 'string', 'type?': 'string' }),
          ).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(
                type({
                  'type?': 'string',
                  'value?': type({ 'type?': 'string', 'value?': 'string' }),
                }),
              ).array(),
            }),
          ).array(),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChannelsGetIntegrationsHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'integrations?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'username?': 'string',
          'alias?': 'string',
          'avatar?': 'string',
          'name?': 'string',
          'triggerWords?': 'string[]',
          'urls?': 'string[]',
          'token?': 'string',
          'script?': 'string',
          'scriptEnabled?': 'boolean',
          'impersonateUser?': 'boolean',
          'scriptCompiled?': 'string',
          'scriptError?': 'string',
          'type?': 'string',
          'userId?': 'string',
          'channel?': type(type({})).array(),
          '_createdAt?': 'string',
          '_createdBy?': type({ 'username?': 'string', '_id?': 'string' }),
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChannelsConvertToTeamHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type('unknown | unknown')['~standard'] },
  response: {
    '~standard': type({
      'team?': type({
        '_id?': 'string',
        'name?': 'string',
        'type?': 'number.integer',
        'createdAt?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
        'roomId?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RoomsSaveNotificationHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The channel's id"),
      notifications: type({
        'desktopNotifications?': type('string').describe(
          'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
        ),
        'disableNotifications?': type('string').describe(
          "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
        ),
        'emailNotifications?': type('string').describe(
          'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
        ),
        'audioNotificationValue?': type('string').describe(
          'The value for audio notification sound.',
        ),
        'desktopNotificationDuration?': type('string').describe(
          'The value for desktop notification duration.',
        ),
        'audioNotifications?': type('string').describe(
          'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
        ),
        'unreadAlert?': type('string').describe(
          'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
        ),
        'hideUnreadStatus?': type('string').describe(
          'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
        ),
        'mobilePushNotifications?': type('string').describe(
          'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
        ),
      }).describe('The object that contains the following parameters.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RoomsSaveDraftHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      rid: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The room ID.'),
      draft: type('string').describe('The draft text. Send an empty string to clear the draft.'),
      'tmid?': type('string')
        .and(/^[^.$]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
        ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1RoomsAdminRoomsHandler = defineHandler({
  query: {
    '~standard': type({
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'description?': 'string',
          'broadcast?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ro?': 'boolean',
          'default?': 'boolean',
          'topic?': 'string',
          'announcement?': 'string',
          'customFields?': type({}).describe('The custom fields set on the room.'),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RoomsCleanHistoryHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The room ID.'),
      latest: type('string').describe('The end of time range of messages.'),
      oldest: type('string').describe('The start of the time range of messages.'),
      'inclusive?': type('boolean').describe(
        'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
      ),
      'excludePinned?': type('boolean').describe(
        'Whether pinned messages should be deleted. By default, the value is false.',
      ),
      'filesOnly?': type('boolean').describe(
        'Whether to only delete files and keep messages intact. By default, the value is false.',
      ),
      'users?': type('string[]').describe(
        'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
      ),
      'limit?': type('number.integer').describe(
        'The amount of messages to prune. By default, the value is 0 (all).',
      ),
      'ignoreDiscussion?': type('boolean').describe(
        "If true, discussions aren't pruned. By default, the value is false.",
      ),
      'ignoreDiscussionOrigin?': type('boolean').describe(
        'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
      ),
      'ignoreThreads?': type('boolean').describe(
        "If true, threads aren't pruned. By default, the value is false.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1RoomsHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'previous?': 'string',
      'next?': 'string',
      'aroundId?': 'string',
      'lastSeen?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'showThreadMessages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
        }),
      )
        .array()
        .describe('The messages, ordered newest first.'),
      'cursor?': type({
        'next?': type('string | null').describe(
          'The cursor for newer messages, or `null` if there are none.',
        ),
        'previous?': type('string | null').describe(
          'The cursor for older messages, or `null` if there are none.',
        ),
      }),
      'firstUnread?': type({}).describe(
        'The oldest unread message that was not loaded in this response. Returned only when `lastSeen` is provided and unread messages exist beyond the returned messages.',
      ),
      'unreadNotLoaded?': type('number.integer').describe(
        'The number of unread messages newer than `lastSeen` that were not loaded in this response.',
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RoomsInfoHandler = defineHandler({
  query: { '~standard': type({ 'roomId?': 'string', 'roomName?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'room?': type({
        '_id?': 'string',
        'ts?': 'string',
        't?': 'string',
        'name?': 'string',
        'usernames?': type(type({})).array(),
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        '_updatedAt?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'default?': 'boolean',
        'lastMessage?': type({
          '_id?': 'string',
          't?': 'string',
          'rid?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'alias?': 'string | null',
          'attachments?': type(type({})).array(),
          'file?': type({ '_id?': 'string', 'name?': 'string', 'type?': 'string' }),
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'groupable?': 'boolean',
          'drid?': 'string',
          '_updatedAt?': 'string',
        }),
        'lm?': 'string',
      }),
      'classificationBanner?': type({
        'style?': "'classic'",
        'uppercase?': 'boolean',
        'monospace?': 'boolean',
        'text?': type('string').describe('The banner text shown in the room.'),
        'segments?': type(
          type({
            'attrId?': type('string').describe(
              'The `id` of the attribute entry in the banner configuration.',
            ),
            'text?': 'string',
          }),
        )
          .array()
          .describe(
            'One entry per attribute shown in the banner of an ABAC-managed room. Empty for a banner from the non-ABAC banner list.',
          ),
        'backgroundColor?': type('string').describe(
          'The banner background color, in `#RRGGBB` format.',
        ),
        'color?': type('string').describe('The banner text color, in `#RRGGBB` format.'),
      }).describe(
        'The classification banner that applies to the room. Present only when a configured banner applies. Contains the resolved banner only, not the banner configuration.',
      ),
      'abacRequiredAttributes?': type('string[]').describe(
        'Attribute keys required in every ABAC room. Present only while ABAC enforcement across all workspace rooms is on.',
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RoomsGetDiscussionsHandler = defineHandler({
  query: {
    '~standard': type({
      'roomName?': 'string',
      'roomId?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'discussions?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          '_updatedAt?': 'string',
          'topic?': 'string',
          'prid?': 'string',
          'encrypted?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RoomsGetHandler = defineHandler({
  query: { '~standard': type({ 'updatedSince?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'update?': type(
        type({
          '_id?': 'string',
          'ts?': 'string',
          't?': 'string',
          'name?': 'string',
          'usernames?': 'string[]',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          '_updatedAt?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'default?': 'boolean',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'rid?': 'string',
            'ts?': 'string',
            'msg?': 'string',
            'alias?': 'string | null',
            'attachments?': type(AttachmentSchema).array(),
            'file?': type({ '_id?': 'string', 'name?': 'string', 'type?': 'string' }),
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'groupable?': 'boolean',
            'drid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({ 'url?': 'string', 'meta?': type({}) })).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
          'uids?': 'string[]',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
        }),
      ).array(),
      'remove?': type(type({})).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RoomsJoinHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        roomId: type('string').describe(
          'The ID of the room to join. Provide either `roomId` or `roomName`.',
        ),
        'joinCode?': type('string').describe(
          "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
        ),
        '+': 'reject',
      }),
    ).or(
      type({
        roomName: type('string').describe(
          'The name of the room to join. Provide either `roomId` or `roomName`.',
        ),
        'joinCode?': type('string').describe(
          "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
        ),
        '+': 'reject',
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'room?': type({
        '_id?': 'string',
        'name?': 'string',
        'fname?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RoomsLeaveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe('The room ID that you want to leave.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RoomsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ roomId: type('string').describe('The room ID that you want to delete.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RoomsFavoriteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
      ),
      favorite: type('boolean').describe('A boolean to mark the room as favourite or not.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1RoomsAutocompleteAvailableForTeamsHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'items?': type(
        type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RoomsAutocompleteChannelAndPrivateHandler = defineHandler({
  query: { '~standard': type({ selector: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'items?': type(
        type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RoomsAutocompleteAdminRoomsHandler = defineHandler({
  query: { '~standard': type({ selector: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'items?': type(
        type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RoomsAdminRoomsGetRoomHandler = defineHandler({
  query: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'name?': 'string',
      'fname?': 'string',
      't?': 'string',
      'msgs?': 'number.integer',
      'usersCount?': 'number.integer',
      'u?': type({ '_id?': 'string', 'username?': 'string' }),
      'ro?': 'boolean',
      'default?': 'boolean',
      'customFields?': type({}).describe('The custom fields set on the room.'),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RoomsSaveRoomSettingsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      rid: type('string').describe('The room ID.'),
      'roomName?': type('string').describe('The name of the room.'),
      'roomDescription?': type('string').describe('The description of the room.'),
      'roomAvatar?': type('string').describe('The base64 image.'),
      'featured?': type('boolean').describe('Whether the room is featured or not.'),
      'roomTopic?': type('string').describe('The topic of the room.'),
      'roomAnnouncement?': type('string').describe('The announcement of the room.'),
      'roomCustomFields?': type({}).describe('An object of the custom fields of the room.'),
      'roomType?': type('string').describe(
        'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
      ),
      'readOnly?': type('boolean').describe('Whether the room is read-only or not.'),
      'reactWhenReadOnly?': type('boolean').describe(
        'Whether users can react when the room is read-only.',
      ),
      'systemMessages?': type('string[]').describe('The system messages that the room supports.'),
      'default?': type('boolean').describe('Whether the room is the default room or not.'),
      'joinCode?': type('string').describe('The join code of the room.'),
      'streamingOptions?': type({}).describe('The streaming options of the room.'),
      'retentionEnabled?': type('boolean').describe(
        'Whether retention is enabled for the room or not.',
      ),
      'retentionMaxAge?': type('string').describe(
        'The maximum age (in days) of messages to be retained in the room.',
      ),
      'retentionExcludePinned?': type('boolean').describe(
        'Whether to exclude pinned messages from retention or not.',
      ),
      'retentionFilesOnly?': type('boolean').describe(
        'Whether to retain only files in the room or not.',
      ),
      'retentionIgnoreThreads?': type('boolean').describe(
        'Whether to ignore threads when retaining messages or not.',
      ),
      'retentionOverrideGlobal?': type('boolean').describe(
        'Whether to override the global retention settings for the room or not.',
      ),
      'encrypted?': type('boolean').describe('Whether the room is encrypted or not.'),
      'favorite?': type({}).describe(
        'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
      ),
      'sidepanel?': type({
        'items?': type('string[]').describe('The options are `discussions` and `channels`.'),
      }).describe("List the team's channels or discussions to be displayed in the sidepanel."),
    })['~standard'],
  },
  response: { '~standard': type({ 'rid?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1RoomsNameExistsHandler = defineHandler({
  query: { '~standard': type({ roomName: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'exists?': 'boolean', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RoomsChangeArchivationStateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      rid: type('string').describe('The room Id.'),
      action: type('string').describe('It can either be archive or otherwise unarchived.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RoomsExportHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      rid: type('string').describe('The room ID.'),
      type: type('string').describe(
        'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
      ),
      'dateFrom?': type('string').describe(
        'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
      ),
      'dateTo?': type('string').describe(
        'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
      ),
      'format?': type('string').describe(
        'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
      ),
      'toUsers?': type('string[]').describe(
        'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
      ),
      'toEmails?': type('string[]').describe(
        'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
      ),
      'messages?': type('string[]').describe(
        'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
      ),
      'subject?': type('string').describe(
        'The subject of the email. It is required if `type` is `email`. ',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RoomsMuteUserHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      userId: type('string').describe(
        'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
      ),
      roomId: type('string').describe('The room ID.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RoomsUnmuteUserHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      userId: type('string').describe(
        'The user that you want to unmute. Alternatively, use the `username` parameter.',
      ),
      roomId: type('string').describe('The room ID.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RoomsCreateDiscussionHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      prid: type('string').describe('Parent room ID of the discussion.'),
      t_name: type('string').describe('Discussion name.'),
      'users?': type('string[]').describe(
        'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
      ),
      'pmid?': type('string').describe(
        'Parent message ID (if the discussion comes from a message).',
      ),
      'reply?': type('string').describe('The reply of the discussion.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'discussion?': type({
        'rid?': 'string',
        'name?': 'string',
        'fname?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'topic?': 'string',
        'prid?': 'string',
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        'default?': 'boolean',
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RoomsImagesHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'startingFromId?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'files?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'size?': 'number.integer',
          'type?': 'string',
          'rid?': 'string',
          'userId?': 'string',
          'store?': 'string',
          '_updatedAt?': 'string',
          'identify?': type({
            'format?': 'string',
            'size?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
          }),
          'complete?': 'boolean',
          'etag?': 'string',
          'path?': 'string',
          'progress?': 'number.integer',
          'token?': 'string',
          'uploadedAt?': 'string',
          'uploading?': 'boolean',
          'url?': 'string',
          'typeGroup?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1AuditRoomsMembersHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'filter?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'members?': type(
        type({
          '_id?': 'string',
          'status?': 'string',
          'name?': 'string',
          'username?': 'string',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RoomsMembersOrderedByRoleHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'roomName?': 'string',
      'filter?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'members?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          '_updatedAt?': 'string',
          'name?': 'string',
          'roles?': 'string[]',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1TeamsCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The team name.'),
      type: type('0 | 1').describe(
        'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
      ),
      'members?': type('string[]').describe('The user IDs to add to the team when it is created.'),
      'room?': type({
        'id?': type('string').describe(
          "The ID of an existing room to use as the team's main room.",
        ),
        'readOnly?': 'boolean',
      }),
      'sidepanel?': type({
        'items?': type('string[]').describe('The options are `discussions` and `channels`.'),
      }).describe("List the team's channels or discussions to be displayed in the sidepanel."),
      'owner?': type('string').describe('Set the owner of the team.'),
      'abacAttributes?': type({ '[string]': 'string[]' }).describe(
        'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'team?': type({
        '_id?': 'string',
        'name?': 'string',
        'type?': 'number.integer',
        'createdAt?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
        'roomId?': 'string',
      }),
      'skippedMembers?': type('string[]').describe(
        "Usernames of the requested members who were not added because they do not meet the team's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1TeamsListAllHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'teams?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'type?': 'number.integer',
          'createdAt?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          'roomId?': 'string',
          'rooms?': 'number.integer',
          'numberOfUsers?': 'number.integer',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1TeamsListHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': 'unknown',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'teams?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'type?': 'number.integer',
          'createdAt?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          'roomId?': 'string',
          'rooms?': 'number.integer',
          'numberOfUsers?': 'number.integer',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1TeamsInfoHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string', 'teamName?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'teamInfo?': type({
        '_id?': 'string',
        'name?': 'string',
        'type?': 'number.integer',
        'createdAt?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
        'roomId?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1TeamsUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      teamId: type('string').describe('The team ID.'),
      data: type({ 'name?': 'string', 'type?': 'number.integer' }).describe(
        'The new team name and type (0 - public, 1 - private).',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1TeamsAddMembersHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      teamId: type('string').describe(
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      members: type(
        type({
          'userId?': 'string',
          'roles?': type('string[]').describe(
            "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
          ),
        }),
      )
        .array()
        .describe('The users (IDs and roles) to add to the team.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1TeamsUpdateMemberHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      teamId: type('string').describe(
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      member: type({
        'userId?': type('string').describe('Enter the user ID.'),
        'roles?': type('unknown[]').describe(
          "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
        ),
      }).describe('The users (IDs and roles) to add or update in the team.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1TeamsMembersHandler = defineHandler({
  query: {
    '~standard': type({
      'teamName?': 'string',
      'teamId?': 'string',
      'name?': 'string',
      'username?': 'string',
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'members?': type(
        type({
          'user?': type({
            '_id?': 'string',
            'username?': 'string',
            'name?': 'string',
            'status?': 'string',
            'settings?': type({
              'preferences?': type({ 'themeAppearence?': 'string' }),
              'profile?': type({}),
            }),
          }),
          'roles?': 'string[]',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'createdAt?': 'string',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1TeamsLeaveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      teamId: type('string').describe(
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      rooms: type('string[]').describe('The team room IDs to remove the user from.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1TeamsRemoveMemberHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      teamId: type('string').describe(
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      userId: type('string').describe('The user ID to remove from the team.'),
      'rooms?': type('string[]').describe('The rooms (IDs) from which the user should be removed.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1TeamsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'teamName?': type('string').describe(
        'Enter the team name. This parameter is required if `teamId` is not provided.',
      ),
      'teamId?': type('string').describe(
        'Enter the team ID. This parameter is required if `teamName` is not provided.',
      ),
      'roomsToRemove?': type('string[]').describe('The room IDs to delete along with the team.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1TeamsAutocompleteHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'teams?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'fname?': 'string',
          't?': 'string',
          'teamId?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1TeamsConvertToChannelHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      teamId: type('string').describe('The team ID that you want to convert to a channel.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1TeamsAddRoomsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      teamId: type('string').describe(
        "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      rooms: type('string[]').describe('The IDs of the rooms to be added to the team.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'description?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lm?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'msg?': 'string',
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'blockId?': 'string',
                'callId?': 'string',
                'appId?': 'string',
              }),
            ).array(),
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'rid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
          }),
          'teamId?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1TeamsRemoveRoomHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'teamName?': type('string').describe(
        'Enter the team name. This parameter is required if `teamId` is not provided.',
      ),
      'teamId?': type('string').describe(
        'Enter the team ID. This parameter is required if `teamName` is not provided.',
      ),
      'roomId?': type('string').describe('The room ID to be removed from the team.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'room?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'description?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'federated?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lm?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          't?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'blocks?': type(
            type({
              'type?': 'string',
              'blockId?': 'string',
              'callId?': 'string',
              'appId?': 'string',
            }),
          ).array(),
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'rid?': 'string',
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
        }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1TeamsUpdateRoomHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The room ID that you want to update.'),
      isDefault: type('boolean').describe('Sets the room as auto-join (true) or not (false).'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'room?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'description?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'federated?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lm?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          't?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'blocks?': type(
            type({
              'type?': 'string',
              'blockId?': 'string',
              'callId?': 'string',
              'appId?': 'string',
            }),
          ).array(),
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'rid?': 'string',
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
        }),
        'teamId?': 'string',
        'teamDefault?': 'boolean',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1TeamsListRoomsHandler = defineHandler({
  query: {
    '~standard': type({
      'teamId?': 'string',
      'teamName?': 'string',
      'type?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'description?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lm?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'msg?': 'string',
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'blockId?': 'string',
                'callId?': 'string',
                'appId?': 'string',
              }),
            ).array(),
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'rid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
          }),
          'teamId?': 'string',
          'teamDefault?': 'boolean',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1TeamsListRoomsOfUserHandler = defineHandler({
  query: {
    '~standard': type({
      'teamName?': 'string',
      'teamId?': 'string',
      userId: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'description?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lm?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'msg?': 'string',
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'blockId?': 'string',
                'callId?': 'string',
                'appId?': 'string',
              }),
            ).array(),
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'rid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
          }),
          'teamId?': 'string',
          'teamDefault?': 'boolean',
          'isLastOwner?': 'boolean',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1TeamsListChildrenHandler = defineHandler({
  query: {
    '~standard': type({
      'teamName?': 'string',
      'teamId?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'filter?': 'string',
      'type?': 'string',
      'roomId?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'total?': 'number.integer',
      'data?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          '_updatedAt?': 'string',
          'topic?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          'teamId?': 'string',
          'teamMain?': 'boolean',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
          'customFields?': type({}),
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GroupsOnlineHandler = defineHandler({
  query: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'online?': type(type({ '_id?': 'string', 'username?': 'string' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GroupsGetIntegrationsHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'integrations?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'username?': 'string',
          'alias?': 'string',
          'avatar?': 'string',
          'name?': 'string',
          'triggerWords?': 'string[]',
          'urls?': 'string[]',
          'token?': 'string',
          'script?': 'string',
          'scriptEnabled?': 'boolean',
          'impersonateUser?': 'boolean',
          'scriptCompiled?': 'string',
          'scriptError?': 'string',
          'type?': 'string',
          'userId?': 'string',
          'channel?': 'string[]',
          '_createdAt?': 'string',
          '_createdBy?': type({ 'username?': 'string', '_id?': 'string' }),
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsAddAllHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      'activeUsersOnly?': type('boolean').describe('Add only active users to the room.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsAddLeaderHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The groups's (private channel) ID."),
      userId: type('string').describe("The user's ID."),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsAddModeratorHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The groups's (private channel) ID."),
      userId: type('string').describe("The user's ID."),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsAddOwnerHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("Enter the group's (private channel) ID."),
      userId: type('string').describe("Enter the user's ID."),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsArchiveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsCloseHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe(
        "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1GroupsCountersHandler = defineHandler({
  query: {
    '~standard': type({ 'roomId?': 'string', 'roomName?': 'string', 'userId?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'joined?': 'boolean',
      'members?': 'number.integer',
      'unreads?': 'number.integer',
      'unreadsFrom?': 'string',
      'msgs?': 'number.integer',
      'latest?': 'string',
      'userMentions?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the new private group.'),
      'readOnly?': type('boolean').describe(
        'Set if the private channel is read-only or not. The default value is false.',
      ),
      'members?': type('string[]').describe(
        'The users to add to the private channel when it is created.',
      ),
      'excludeSelf?': type('boolean').describe(
        'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
      ),
      'customFields?': type({}).describe(
        'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
      ),
      'abacAttributes?': type({ '[string]': 'string[]' }).describe(
        'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
      ),
      'extraData?': type({
        'broadcast?': type('boolean').describe(
          'Whether the group should be a broadcast group. False by default.',
        ),
        'encrypted?': type('boolean').describe(
          'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
        ),
        'teamId?': type('string').describe(
          'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
        ),
        'xmppFederated?': type('boolean').describe(
          "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
        ),
      }).describe(
        'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usersCount?': 'number.integer',
        'abacAttributes?': type(type({ 'key?': 'string', 'values?': 'string[]' }))
          .array()
          .describe(
            "The room's ABAC attributes. Returned when the private channel was created with `abacAttributes`.",
          ),
        'xmppFederation?': XmppFederationSchema,
      }),
      'skippedMembers?': type('string[]').describe(
        "Usernames of the requested members who were not added because they do not meet the room's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe(
        "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      'roomName?': type('string').describe(
        'Enter the room name. This parameter is required if no `roomId` is provided.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1GroupsHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'latest?': 'string',
      'oldest?': 'string',
      'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unreads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          't?': 'string',
          'groupable?': 'boolean',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GroupsInfoHandler = defineHandler({
  query: { '~standard': type({ 'roomId?': 'string', 'roomName?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        'fname?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'customFields?': type({}),
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsInviteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe(
        "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      'roomName?': type('string').describe(
        'The group name. This parameter is required if no `roomId` is provided.',
      ),
      'userId?': type('string').describe(
        'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
      ),
      'username?': type('string').describe(
        'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
      ),
      'userIds?': type('string[]').describe(
        'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
      ),
      'usernames?': type('string[]').describe(
        'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'ts?': 'string',
        't?': 'string',
        'name?': 'string',
        'usernames?': 'string[]',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'msgs?': 'number.integer',
        '_updatedAt?': 'string',
        'lm?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsKickHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        'Enter the private room ID from which you want to remove the user.',
      ),
      userId: type('string').describe('Enter the user ID that you want to remove.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsLeaveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe('The group ID that you want to leave.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GroupsListAllHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'groups?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'fname?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'customFields?': type({ 'companyId?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GroupsListHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'groups?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GroupsMembersHandler = defineHandler({
  query: {
    '~standard': type({
      'roomId?': 'string',
      'roomName?': 'string',
      'sort?': 'unknown',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'members?': type(
        type({
          '_id?': 'string',
          'status?': 'string',
          'name?': 'string',
          'utcOffset?': 'number.integer',
          'username?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GroupsMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'roomId?': 'string',
      'roomName?': 'string',
      'sort?': 'unknown',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mentionIds?': 'string',
      'starredIds?': 'string',
      'pinned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'reactions?': type({ ':frowning2:?': type({ 'usernames?': 'string[]' }) }),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'starred?': type({ '_id?': 'string' }),
          't?': 'string',
          'groupable?': 'boolean',
          'attachments?': type(AttachmentSchema).array(),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GroupsModeratorsHandler = defineHandler({
  query: { '~standard': type({ 'roomId?': 'string', 'roomName?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'moderators?': type(type({})).array(), 'success?': 'boolean' })[
      '~standard'
    ],
  },
})

export const postApiV1GroupsOpenHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsRemoveLeaderHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      userId: type('string').describe('The user ID.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsRemoveModeratorHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      userId: type('string').describe(
        'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsRemoveOwnerHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      userId: type('string').describe('The ID of the user to be removed as owner '),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsRenameHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      name: type('string').describe(
        'The new name of the private group. It can not be the same as another or the existing name.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsSetAnnouncementHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      announcement: type('string').describe('The announcement to set for the private group.'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'announcement?': 'string', 'success?': 'boolean' })['~standard'],
  },
})

export const postApiV1GroupsSetCustomFieldsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      customFields: type({}).describe('The custom fields to set for the private group.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'fname?': 'string',
        '_updatedAt?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sidepanel?': type({ 'items?': 'string[]' }),
        'teamId?': 'string',
        'teamMain?': 'boolean',
        'rolePrioritiesCreated?': 'number.integer',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
        'encrypted?': 'boolean',
        'e2eKeyId?': 'string',
        'retention?': type({ 'enabled?': 'boolean', 'overrideGlobal?': 'boolean' }),
        'announcement?': 'string',
        'announcementDetails?': 'string',
        'customFields?': type({ 'company?': 'string' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsSetDescriptionHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      description: type('string').describe('Enter a description for the private channel.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'description?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsSetPurposeHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The private group ID.'),
      purpose: type('string').describe('The group purpose'),
    })['~standard'],
  },
  response: { '~standard': type({ 'purpose?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsSetReadOnlyHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      readOnly: type('boolean').describe('Boolean to represent the group read-only status'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsSetTopicHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      topic: type('string').describe("Enter the group's topic."),
    })['~standard'],
  },
  response: { '~standard': type({ 'topic?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1GroupsSetTypeHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      type: type('string').describe('Enter the group type.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsUnarchiveHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The room ID that you want to unarchive.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1GroupsFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'roomName?': 'string',
      'roomId?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      'typeGroup?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'files?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'size?': 'number.integer',
          'type?': 'string',
          'rid?': 'string',
          'description?': 'string',
          'store?': 'string',
          'complete?': 'boolean',
          'uploading?': 'boolean',
          'extension?': 'string',
          'progress?': 'number.integer',
          'user?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'instanceId?': 'string',
          'etag?': 'string',
          'path?': 'string',
          'token?': 'string',
          'uploadedAt?': 'string',
          'url?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsSetEncryptedHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      encrypted: type('boolean').describe('Whether or not to encrypt the room.'),
      roomId: type('string').describe(
        'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'group?': type({
        '_id?': 'string',
        'fname?': 'string',
        'description?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'teamMain?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'teamId?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1GroupsConvertToTeamHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe(
        'Enter the private channel that you want to convert to a private team.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'team?': type({
        '_id?': 'string',
        'name?': 'string',
        'type?': 'number.integer',
        'createdAt?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
        'roomId?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GroupsRolesHandler = defineHandler({
  query: { '~standard': type({ roomId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'roles?': type(
        type({
          'rid?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'roles?': 'string[]',
          '_id?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1DirectoryHandler = defineHandler({
  query: {
    '~standard': type({
      'text?': 'string',
      'type?': 'string',
      'workspace?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type(
        type({
          '_id?': 'string',
          'createdAt?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'name?': 'string',
          'username?': 'string',
          'avatarETag?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RoomsOpenHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ roomId: type('string').describe('The ID of the room to open.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1RoomsHideHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type({ 'roomId?': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1FindOrCreateInviteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      rid: type('string').describe('The room ID that the invite is being created for.'),
      days: type('number.integer').describe(
        'The number of days that the invite will be valid for. Send `0` for unlimited.',
      ),
      maxUses: type('number.integer').describe(
        'The number of times that the invite can be used. Send `0` for unlimited.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        '_id?': 'string',
        'days?': 'number.integer',
        'maxUses?': 'number.integer',
        'rid?': 'string',
        'userId?': 'string',
        'createdAt?': 'string',
        'expires?': 'string | null',
        'uses?': 'number.integer',
        '_updatedAt?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const getApiV1RoomsRolesHandler = defineHandler({
  query: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'roles?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'roles?': 'string[]',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1RoomsIsMemberHandler = defineHandler({
  query: { '~standard': type({ roomId: 'string', userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'isMember?': 'boolean', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      selector: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'items?': type(
        type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
      ).array(),
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RoomsMediaRidHandler = defineHandler({
  param: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  form: {
    '~standard': type({
      file: type('File').describe('The file to upload.'),
      'content?': type('string').describe(
        'A JSON-encoded object containing additional metadata for the uploaded file.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'file?': type({ '_id?': 'string', 'url?': 'string' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1RoomsMediaConfirmRidFileIdHandler = defineHandler({
  param: { '~standard': type({ rid: 'string', fileId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string').describe('Enter a file description.'),
      'fileName?': type('string').describe('Overrides the file name stored during upload.'),
      'fileContent?': type({}).describe('Overrides the file content stored during upload.'),
      'emoji?': type('string').describe(
        'The emoji you enter will be displayed as the avatar when the message is sent.',
      ),
      'groupable?': type('boolean').describe('Whether or not multiple messages can be grouped.'),
      'msg?': type('string').describe('Enter a message to be sent with the file.'),
      'tmid?': type('string').describe(
        'If you want to send the file to a thread, enter the thread ID here.',
      ),
      'avatar?': type('string').describe(
        'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
      ),
      'alias?': type('string').describe(
        'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
      ),
      'customFields?': type('string').describe(
        "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'ts?': 'string',
        'msg?': 'string',
        'file?': type({
          '_id?': 'string',
          'name?': 'string',
          'type?': 'string',
          'size?': 'number.integer',
          'format?': 'string',
        }),
        'files?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'type?': 'string',
            'size?': 'number.integer',
            'format?': 'string',
          }),
        ).array(),
        'attachments?': type(
          type({
            'title?': 'string',
            'title_link?': 'string',
            'title_link_download?': 'boolean',
            'image_dimensions?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
            'image_preview?': 'string',
            'image_url?': 'string',
            'image_type?': 'string',
            'image_size?': 'number.integer',
            'type?': 'string',
          }),
        ).array(),
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'urls?': type(type({})).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1UploadsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      fileId: type('string').describe(
        "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'deletedFiles?': 'string[]', 'success?': 'boolean' })['~standard'],
  },
})

export const getApiV1ListInvitesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        '_id?': 'string',
        'days?': 'number.integer',
        'maxUses?': 'number.integer',
        'rid?': 'string',
        'userId?': 'string',
        'createdAt?': 'string',
        'expires?': 'string | null',
        'uses?': 'number.integer',
        '_updatedAt?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const deleteApiV1RemoveInviteIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UseInviteTokenHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ token: type('string').describe('The invite token to use.') })['~standard'],
  },
  response: {
    '~standard': type({
      'room?': type({ '_id?': 'string', 'name?': 'string', 'topic?': 'string' }).describe(
        'The room information.',
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1AbacRoomsRidAttributesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'attributes?': type({ '[string]': 'string[]' }).describe(
        'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const deleteApiV1AbacRoomsRidAttributesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const putApiV1AbacRoomsRidAttributesKeyHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type({ 'values?': 'string[]' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1AbacRoomsRidAttributesKeyHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type({ 'values?': 'string[]' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const deleteApiV1AbacRoomsRidAttributesKeyHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1AbacAttributesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'key?': 'string',
      'values?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'success?': 'boolean',
      'attributes?': type(
        type({ '_id?': 'string', 'key?': 'string', 'values?': 'string[]' }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
    })['~standard'],
  },
})

export const postApiV1AbacAttributesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type({ 'key?': 'string', 'values?': 'string[]' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1AbacUsersSyncHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'usernames?': 'string[]',
      'ids?': 'string[]',
      'emails?': 'string[]',
      'ldapIds?': 'string[]',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1AbacAttributesIdHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'success?': 'boolean', 'key?': 'string', 'values?': 'string[]' })[
      '~standard'
    ],
  },
})

export const putApiV1AbacAttributesIdHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type({ key: 'string', values: 'string[]' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const deleteApiV1AbacAttributesIdHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1AbacAttributesKeyIsInUseHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean', 'inUse?': 'boolean' })['~standard'] },
})

export const getApiV1AbacAttributesListKeysHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type(type({ 'key?': 'string', 'label?': 'string' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1AbacAttributesListAssignableHandler = defineHandler({
  query: { '~standard': type({ 'rid?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'attributes?': type(type({ 'key?': 'string', 'values?': 'string[]' })).array(),
      'requiredKeys?': 'string[]',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1AbacRoomsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'filter?': 'string',
      'filterType?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'success?': 'boolean',
      'rooms?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          't?': 'string',
          'abacAttributes?': type(type({ 'key?': 'string', 'values?': 'string[]' })).array(),
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
    })['~standard'],
  },
})

export const postApiV1AbacRoomsEvaluateMembershipHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'members?': type('string[]').describe(
        'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
      ),
      'excludeSelf?': type('boolean').describe(
        'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
      ),
      'rid?': type('string').describe(
        'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
      ),
      attributes: type({ '[string]': 'string[]' }).describe(
        'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
      ),
      'filter?': type('string').describe(
        'Existing room form only. Text to search members by. Matches the username or the name.',
      ),
      'group?': type("'loses' | 'retains'").describe(
        'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
      ),
      'after?': type({ '_id?': 'string', 'username?': 'string' }).describe(
        'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'compliant?': type(type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }))
        .array()
        .describe('New room form. Users who would be added.'),
      'nonCompliant?': type(type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }))
        .array()
        .describe('New room form. Users who would be skipped.'),
      'inconclusive?': type(type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }))
        .array()
        .describe('New room form. Users whose access could not be decided.'),
      'creator?': type("'compliant' | 'nonCompliant' | 'inconclusive'").describe(
        "New room form. The caller's verdict.",
      ),
      'members?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'name?': 'string',
          'verdict?': "'compliant' | 'nonCompliant' | 'inconclusive'",
          'roles?': type('string[]').describe(
            "The member's room roles, for example `owner`. Omitted for members without a room role.",
          ),
        }),
      )
        .array()
        .describe('Existing room form. The evaluated members on this page.'),
      'count?': type('number.integer').describe(
        'Existing room form. Number of members returned on this page.',
      ),
      'checked?': type('number.integer').describe(
        'Existing room form. Number of members checked to build this page.',
      ),
      'total?': type('number.integer').describe(
        'Existing room form. Total number of room members, when known.',
      ),
      'next?': type({ '_id?': 'string', 'username?': 'string' }).describe(
        'Existing room form. Cursor to pass as `after` for the next page. Absent on the last page.',
      ),
      'editor?': type("'compliant' | 'nonCompliant' | 'inconclusive'").describe(
        "Existing room form, first page only. The caller's verdict when the caller is a room member.",
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1AbacAuditHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': 'string',
      'end?': 'string',
      'actor?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'success?': 'boolean',
      'events?': type(
        type({
          '_id?': 'string',
          'ts?': 'string',
          't?': type('string').describe(
            'The event type, for example `abac.membership.evaluated`, `abac.attribute.changed`, `abac.object.attribute.changed` or `abac.action.performed`.',
          ),
          'actor?': type({
            'type?': 'string',
            '_id?': 'string',
            'username?': 'string',
            'ip?': 'string',
            'useragent?': 'string',
          }),
          'data?': type(type({ 'key?': 'string', 'value?': 'unknown' }))
            .array()
            .describe(
              'Event details as a list of key and value pairs. The keys depend on the event type.',
            ),
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
    })['~standard'],
  },
})

export const getApiV1AbacPdpHealthHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'available?': type('true').describe('Indicates whether the PDP is available.'),
      'message?': type('string').describe('Health check message.'),
      'success?': type('boolean').describe('Indicates if the request was successful.'),
    })['~standard'],
  },
})

export const getApiV1SubscriptionsGetHandler = defineHandler({
  query: { '~standard': type({ 'updatedSince?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'update?': type(SubscriptionSchema).array(),
      'remove?': type(type({})).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1SubscriptionsGetOneHandler = defineHandler({
  query: { '~standard': type({ roomId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'subscription?': SubscriptionSchema, 'success?': 'boolean' })['~standard'],
  },
})

export const postApiV1SubscriptionsReadHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({ roomId: type('string').describe('The room ID.'), 'readThreads?': 'boolean' }),
    ).or(type({ rid: type('string').describe('The room ID.'), 'readThreads?': 'boolean' }))[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1SubscriptionsUnreadHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type(type({ roomId: type('string').describe('The room ID.') })).or(
      type({
        firstUnreadMessage: type({
          '_id?': type('string').describe('The message ID.'),
          ' _id': 'unknown',
        }),
      }),
    )['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})
