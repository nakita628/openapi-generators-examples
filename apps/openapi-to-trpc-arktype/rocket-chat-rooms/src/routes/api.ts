import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttachmentSchema, SubscriptionSchema, XmppFederationSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1ChannelsCreate: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddAll: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's ID."),
        'activeUsersOnly?': type('boolean').describe(
          'Add only active users. It is `false` by default.',
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddLeader: t.procedure
    .input(
      type({
        roomId: type('string').describe('The channel ID.'),
        userId: type('string').describe('The ID of the user to be made leader.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddModerator: t.procedure
    .input(
      type({
        roomId: type('string').describe('The channel ID.'),
        userId: type('string').describe('The user ID that you want to set as the moderator.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsAddOwner: t.procedure
    .input(
      type({
        roomId: type('string').describe('The channel ID.'),
        userId: type('string').describe('The user ID that you want to set as the channel owner.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsAnonymousread: t.procedure
    .input(
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsArchive: t.procedure
    .input(type({ roomId: type('string').describe('The channel ID that you want to archive.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsClose: t.procedure
    .input(
      type({
        roomId: type('string').describe('The channel ID that you want to close from your list.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsCounters: t.procedure
    .input(type({ 'roomId?': 'string', 'roomName?': 'string', 'userId?': 'string' }))
    .output(
      type({
        'joined?': 'boolean',
        'members?': 'number.integer',
        'unreads?': 'number.integer',
        'unreadsFrom?': 'string',
        'msgs?': 'number.integer',
        'latest?': 'string',
        'userMentions?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsDelete: t.procedure
    .input(
      type({
        'roomId?': type('string').describe(
          'Enter the room ID. This parameter is required if no `roomName` is provided.',
        ),
        'roomName?': type('string').describe(
          'Enter the room name. This parameter is required if no `roomId` is provided.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsFiles: t.procedure
    .input(
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'sort?': 'unknown',
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'typeGroup?': 'string',
        'name?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsHistory: t.procedure
    .input(
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'sort?': 'unknown',
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'latest?': 'string',
        'oldest?': 'string',
        'inclusive?': 'boolean',
        'showThreadMessages?': 'boolean',
        'unreads?': 'boolean',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsInfo: t.procedure
    .input(type({ 'roomId?': 'string', 'roomName?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsInvite: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsJoin: t.procedure
    .input(
      type({
        roomId: type('string').describe('The channel ID.'),
        'joinCode?': type('string').describe(
          "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsKick: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's id"),
        userId: type('string').describe('The id of the user to be removed.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsLeave: t.procedure
    .input(type({ 'roomId?': type('string').describe('The channel ID that you want to leave.') }))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsListJoined: t.procedure
    .input(type({ 'offset?': 'number.integer', 'count?': 'number.integer', 'sort?': 'unknown' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsList: t.procedure
    .input(type({ 'offset?': 'number.integer', 'count?': 'number.integer', 'sort?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsMembers: t.procedure
    .input(
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'status?': 'string[]',
        'filter?': 'string',
        'sort?': 'unknown',
        'count?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsMessages: t.procedure
    .input(
      type({
        roomId: 'string',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'offset?': 'number.integer',
        'mentionIds?': 'string',
        'starredIds?': 'string',
        'pinned?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsModerators: t.procedure
    .input(type({ 'roomId?': 'string', 'roomName?': 'string' }))
    .output(
      type({
        'moderators?': type(
          type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsOnline: t.procedure
    .input(type({ _id: 'string' }))
    .output(
      type({
        'online?': type(type({ '_id?': 'string', 'username?': 'string' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsOpen: t.procedure
    .input(type({ roomId: type('string').describe("The channel's ID.") }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRemoveLeader: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's id"),
        userId: type('string').describe("The user's id"),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRemoveModerator: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's id"),
        userId: type('string').describe("The user's id"),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRemoveOwner: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's id"),
        userId: type('string').describe("The user's id"),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsRename: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's ID."),
        name: type('string').describe(
          'The new name of the channel. It can not be the same as the current name.',
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsRoles: t.procedure
    .input(type({ 'roomId?': 'string', 'roomName?': 'string' }))
    .output(
      type({
        'roles?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'roles?': 'string[]',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetAnnouncement: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's id"),
        announcement: type('string').describe('The announcement to set for the channel.'),
      }),
    )
    .output(type({ 'announcement?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetCustomFields: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
        ),
        customFields: type({ 'organization?': 'string' }).describe(
          'The custom fields to set for the channel.',
        ),
        organization: 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetDefault: t.procedure
    .input(
      type({
        roomId: type('string').describe('The channel ID.'),
        default: type('boolean').describe('Boolean of whether the room is default or not.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetDescription: t.procedure
    .input(
      type({
        roomId: type('string').describe('The channel ID.'),
        description: type('string').describe('The description to set for the channel.'),
      }),
    )
    .output(type({ 'description?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetJoinCode: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's ID."),
        joinCode: type('string').describe(
          'The join code that will be required for any user to join this channel.',
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetPurpose: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's id"),
        purpose: type('string').describe('The description to set for the channel.'),
      }),
    )
    .output(type({ 'purpose?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetReadOnly: t.procedure
    .input(
      type({
        roomId: type('string').describe('The channel ID.'),
        readOnly: type('boolean').describe('Boolean of whether the room is read-only or not.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetTopic: t.procedure
    .input(
      type({
        roomId: type('string').describe("The channel's ID."),
        topic: type('string').describe("The channel's topic"),
      }),
    )
    .output(type({ 'topic?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsSetType: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
        ),
        type: type('string').describe(
          "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsUnarchive: t.procedure
    .input(
      type({ 'roomId?': type('string').describe('The channel ID that you want to unarchive.') }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsGetAllUserMentionsByChannel: t.procedure
    .input(
      type({
        roomId: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
              type({
                '_id?': 'string',
                'username?': 'string',
                'name?': 'string',
                'type?': 'string',
              }),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChannelsGetIntegrations: t.procedure
    .input(
      type({
        roomId: 'string',
        'offset?': 'number.integer',
        'sort?': 'unknown',
        'count?': 'number.integer',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ChannelsConvertToTeam: t.procedure
    .input(type('unknown | unknown'))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsSaveNotification: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsSaveDraft: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAdminRooms: t.procedure
    .input(
      type({
        'types?': 'string[]',
        'filter?': 'string',
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsCleanHistory: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsHistory: t.procedure
    .input(
      type({
        roomId: 'string',
        'count?': 'number.integer >= 1',
        'previous?': 'string',
        'next?': 'string',
        'aroundId?': 'string',
        'lastSeen?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'showThreadMessages?': 'boolean',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsInfo: t.procedure
    .input(type({ 'roomId?': 'string', 'roomName?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsGetDiscussions: t.procedure
    .input(
      type({
        'roomName?': 'string',
        'roomId?': 'string',
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsGet: t.procedure
    .input(type({ 'updatedSince?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsJoin: t.procedure
    .input(
      type(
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
      ),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsLeave: t.procedure
    .input(type({ 'roomId?': type('string').describe('The room ID that you want to leave.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsDelete: t.procedure
    .input(type({ roomId: type('string').describe('The room ID that you want to delete.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsFavorite: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
        ),
        favorite: type('boolean').describe('A boolean to mark the room as favourite or not.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteAvailableForTeams: t.procedure
    .input(type({ name: 'string' }))
    .output(
      type({
        'items?': type(
          type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteChannelAndPrivate: t.procedure
    .input(type({ selector: 'string' }))
    .output(
      type({
        'items?': type(
          type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteAdminRooms: t.procedure
    .input(type({ selector: 'string' }))
    .output(
      type({
        'items?': type(
          type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAdminRoomsGetRoom: t.procedure
    .input(type({ rid: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsSaveRoomSettings: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'rid?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsNameExists: t.procedure
    .input(type({ roomName: 'string' }))
    .output(type({ 'exists?': 'boolean', 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsChangeArchivationState: t.procedure
    .input(
      type({
        rid: type('string').describe('The room Id.'),
        action: type('string').describe('It can either be archive or otherwise unarchived.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsExport: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsMuteUser: t.procedure
    .input(
      type({
        userId: type('string').describe(
          'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
        ),
        roomId: type('string').describe('The room ID.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsUnmuteUser: t.procedure
    .input(
      type({
        userId: type('string').describe(
          'The user that you want to unmute. Alternatively, use the `username` parameter.',
        ),
        roomId: type('string').describe('The room ID.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsCreateDiscussion: t.procedure
    .input(
      type({
        prid: type('string').describe('Parent room ID of the discussion.'),
        t_name: type('string').describe('Discussion name.'),
        'users?': type('string[]').describe(
          'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
        ),
        'pmid?': type('string').describe(
          'Parent message ID (if the discussion comes from a message).',
        ),
        'reply?': type('string').describe('The reply of the discussion.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsImages: t.procedure
    .input(
      type({
        roomId: 'string',
        'startingFromId?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuditRoomsMembers: t.procedure
    .input(
      type({
        roomId: 'string',
        'filter?': 'string',
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsMembersOrderedByRole: t.procedure
    .input(
      type({
        roomId: 'string',
        'roomName?': 'string',
        'filter?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'string',
        'status?': 'string[]',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsCreate: t.procedure
    .input(
      type({
        name: type('string').describe('The team name.'),
        type: type('0 | 1').describe(
          'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
        ),
        'members?': type('string[]').describe(
          'The user IDs to add to the team when it is created.',
        ),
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListAll: t.procedure
    .input(type({ 'offset?': 'number.integer', 'count?': 'number.integer' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsList: t.procedure
    .input(type({ 'sort?': 'unknown', 'offset?': 'number.integer', 'count?': 'number.integer' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsInfo: t.procedure
    .input(type({ 'teamId?': 'string', 'teamName?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsUpdate: t.procedure
    .input(
      type({
        teamId: type('string').describe('The team ID.'),
        data: type({ 'name?': 'string', 'type?': 'number.integer' }).describe(
          'The new team name and type (0 - public, 1 - private).',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsAddMembers: t.procedure
    .input(
      type({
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
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsUpdateMember: t.procedure
    .input(
      type({
        teamId: type('string').describe(
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        ),
        member: type({
          'userId?': type('string').describe('Enter the user ID.'),
          'roles?': type('unknown[]').describe(
            "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
          ),
        }).describe('The users (IDs and roles) to add or update in the team.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsMembers: t.procedure
    .input(
      type({
        'teamName?': 'string',
        'teamId?': 'string',
        'name?': 'string',
        'username?': 'string',
        'status?': 'string[]',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsLeave: t.procedure
    .input(
      type({
        teamId: type('string').describe(
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        ),
        rooms: type('string[]').describe('The team room IDs to remove the user from.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsRemoveMember: t.procedure
    .input(
      type({
        teamId: type('string').describe(
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        ),
        userId: type('string').describe('The user ID to remove from the team.'),
        'rooms?': type('string[]').describe(
          'The rooms (IDs) from which the user should be removed.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsDelete: t.procedure
    .input(
      type({
        'teamName?': type('string').describe(
          'Enter the team name. This parameter is required if `teamId` is not provided.',
        ),
        'teamId?': type('string').describe(
          'Enter the team ID. This parameter is required if `teamName` is not provided.',
        ),
        'roomsToRemove?': type('string[]').describe('The room IDs to delete along with the team.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsAutocomplete: t.procedure
    .input(type({ name: 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsConvertToChannel: t.procedure
    .input(
      type({
        teamId: type('string').describe('The team ID that you want to convert to a channel.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsAddRooms: t.procedure
    .input(
      type({
        teamId: type('string').describe(
          "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        ),
        rooms: type('string[]').describe('The IDs of the rooms to be added to the team.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsRemoveRoom: t.procedure
    .input(
      type({
        'teamName?': type('string').describe(
          'Enter the team name. This parameter is required if `teamId` is not provided.',
        ),
        'teamId?': type('string').describe(
          'Enter the team ID. This parameter is required if `teamName` is not provided.',
        ),
        'roomId?': type('string').describe('The room ID to be removed from the team.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TeamsUpdateRoom: t.procedure
    .input(
      type({
        roomId: type('string').describe('The room ID that you want to update.'),
        isDefault: type('boolean').describe('Sets the room as auto-join (true) or not (false).'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListRooms: t.procedure
    .input(
      type({
        'teamId?': 'string',
        'teamName?': 'string',
        'type?': 'string',
        'count?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListRoomsOfUser: t.procedure
    .input(
      type({
        'teamName?': 'string',
        'teamId?': 'string',
        userId: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TeamsListChildren: t.procedure
    .input(
      type({
        'teamName?': 'string',
        'teamId?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'filter?': 'string',
        'type?': 'string',
        'roomId?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsOnline: t.procedure
    .input(type({ _id: 'string' }))
    .output(
      type({
        'online?': type(type({ '_id?': 'string', 'username?': 'string' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsGetIntegrations: t.procedure
    .input(
      type({
        roomId: 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddAll: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        'activeUsersOnly?': type('boolean').describe('Add only active users to the room.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddLeader: t.procedure
    .input(
      type({
        roomId: type('string').describe("The groups's (private channel) ID."),
        userId: type('string').describe("The user's ID."),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddModerator: t.procedure
    .input(
      type({
        roomId: type('string').describe("The groups's (private channel) ID."),
        userId: type('string').describe("The user's ID."),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsAddOwner: t.procedure
    .input(
      type({
        roomId: type('string').describe("Enter the group's (private channel) ID."),
        userId: type('string').describe("Enter the user's ID."),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsArchive: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsClose: t.procedure
    .input(
      type({
        'roomId?': type('string').describe(
          "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsCounters: t.procedure
    .input(type({ 'roomId?': 'string', 'roomName?': 'string', 'userId?': 'string' }))
    .output(
      type({
        'joined?': 'boolean',
        'members?': 'number.integer',
        'unreads?': 'number.integer',
        'unreadsFrom?': 'string',
        'msgs?': 'number.integer',
        'latest?': 'string',
        'userMentions?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsCreate: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsDelete: t.procedure
    .input(
      type({
        'roomId?': type('string').describe(
          "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        'roomName?': type('string').describe(
          'Enter the room name. This parameter is required if no `roomId` is provided.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsHistory: t.procedure
    .input(
      type({
        roomId: 'string',
        'latest?': 'string',
        'oldest?': 'string',
        'inclusive?': 'boolean',
        'unreads?': 'boolean',
        'offset?': 'number.integer',
        'count?': 'number.integer',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsInfo: t.procedure
    .input(type({ 'roomId?': 'string', 'roomName?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsInvite: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsKick: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          'Enter the private room ID from which you want to remove the user.',
        ),
        userId: type('string').describe('Enter the user ID that you want to remove.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsLeave: t.procedure
    .input(type({ 'roomId?': type('string').describe('The group ID that you want to leave.') }))
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsListAll: t.procedure
    .input(type({ 'offset?': 'number.integer', 'count?': 'number.integer', 'sort?': 'unknown' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsList: t.procedure
    .input(type({ 'offset?': 'number.integer', 'count?': 'number.integer', 'sort?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsMembers: t.procedure
    .input(
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'sort?': 'unknown',
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'status?': 'string[]',
        'filter?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsMessages: t.procedure
    .input(
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'sort?': 'unknown',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'mentionIds?': 'string',
        'starredIds?': 'string',
        'pinned?': 'boolean',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsModerators: t.procedure
    .input(type({ 'roomId?': 'string', 'roomName?': 'string' }))
    .output(type({ 'moderators?': type(type({})).array(), 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsOpen: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRemoveLeader: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        userId: type('string').describe('The user ID.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRemoveModerator: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        userId: type('string').describe(
          'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRemoveOwner: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        userId: type('string').describe('The ID of the user to be removed as owner '),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsRename: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        name: type('string').describe(
          'The new name of the private group. It can not be the same as another or the existing name.',
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetAnnouncement: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        announcement: type('string').describe('The announcement to set for the private group.'),
      }),
    )
    .output(type({ 'announcement?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetCustomFields: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        customFields: type({}).describe('The custom fields to set for the private group.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetDescription: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        description: type('string').describe('Enter a description for the private channel.'),
      }),
    )
    .output(type({ 'description?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetPurpose: t.procedure
    .input(
      type({
        roomId: type('string').describe('The private group ID.'),
        purpose: type('string').describe('The group purpose'),
      }),
    )
    .output(type({ 'purpose?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetReadOnly: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        readOnly: type('boolean').describe('Boolean to represent the group read-only status'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetTopic: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        topic: type('string').describe("Enter the group's topic."),
      }),
    )
    .output(type({ 'topic?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetType: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        type: type('string').describe('Enter the group type.'),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsUnarchive: t.procedure
    .input(type({ roomId: type('string').describe('The room ID that you want to unarchive.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsFiles: t.procedure
    .input(
      type({
        'roomName?': 'string',
        'roomId?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
        'typeGroup?': 'string',
        'name?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsSetEncrypted: t.procedure
    .input(
      type({
        encrypted: type('boolean').describe('Whether or not to encrypt the room.'),
        roomId: type('string').describe(
          'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GroupsConvertToTeam: t.procedure
    .input(
      type({
        roomId: type('string').describe(
          'Enter the private channel that you want to convert to a private team.',
        ),
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GroupsRoles: t.procedure
    .input(type({ roomId: 'string' }))
    .output(
      type({
        'roles?': type(
          type({
            'rid?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'roles?': 'string[]',
            '_id?': 'string',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Directory: t.procedure
    .input(
      type({
        'text?': 'string',
        'type?': 'string',
        'workspace?': 'string',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsOpen: t.procedure
    .input(type({ roomId: type('string').describe('The ID of the room to open.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsHide: t.procedure
    .input(type({ 'roomId?': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FindOrCreateInvite: t.procedure
    .input(
      type({
        rid: type('string').describe('The room ID that the invite is being created for.'),
        days: type('number.integer').describe(
          'The number of days that the invite will be valid for. Send `0` for unlimited.',
        ),
        maxUses: type('number.integer').describe(
          'The number of times that the invite can be used. Send `0` for unlimited.',
        ),
      }),
    )
    .output(
      type(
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
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsRoles: t.procedure
    .input(type({ rid: 'string' }))
    .output(
      type({
        'roles?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'roles?': 'string[]',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsIsMember: t.procedure
    .input(type({ roomId: 'string', userId: 'string' }))
    .output(type({ 'isMember?': 'boolean', 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoomsAutocompleteChannelAndPrivateWithPagination: t.procedure
    .input(
      type({
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': 'unknown',
        selector: 'string',
      }),
    )
    .output(
      type({
        'items?': type(
          type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
        ).array(),
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsMediaRid: t.procedure
    .input(type({ rid: 'string' }))
    .output(type({ 'file?': type({ '_id?': 'string', 'url?': 'string' }), 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RoomsMediaConfirmRidFileId: t.procedure
    .input(
      type({
        rid: 'string',
        fileId: 'string',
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
      }),
    )
    .output(
      type({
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
              'image_dimensions?': type({
                'width?': 'number.integer',
                'height?': 'number.integer',
              }),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UploadsDelete: t.procedure
    .input(
      type({
        fileId: type('string').describe(
          "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
        ),
      }),
    )
    .output(type({ 'deletedFiles?': 'string[]', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ListInvites: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RemoveInviteId: t.procedure
    .input(type({ _id: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UseInviteToken: t.procedure
    .input(type({ token: type('string').describe('The invite token to use.') }))
    .output(
      type({
        'room?': type({ '_id?': 'string', 'name?': 'string', 'topic?': 'string' }).describe(
          'The room information.',
        ),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacRoomsRidAttributes: t.procedure
    .input(
      type({
        'attributes?': type({ '[string]': 'string[]' }).describe(
          'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbacRoomsRidAttributes: t.procedure
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbacRoomsRidAttributesKey: t.procedure
    .input(type({ 'values?': 'string[]' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacRoomsRidAttributesKey: t.procedure
    .input(type({ 'values?': 'string[]' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbacRoomsRidAttributesKey: t.procedure
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributes: t.procedure
    .input(type({ 'offset?': 'number', 'count?': 'number', 'key?': 'string', 'values?': 'string' }))
    .output(
      type({
        'success?': 'boolean',
        'attributes?': type(
          type({ '_id?': 'string', 'key?': 'string', 'values?': 'string[]' }),
        ).array(),
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacAttributes: t.procedure
    .input(type({ 'key?': 'string', 'values?': 'string[]' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacUsersSync: t.procedure
    .input(
      type({
        'usernames?': 'string[]',
        'ids?': 'string[]',
        'emails?': 'string[]',
        'ldapIds?': 'string[]',
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesId: t.procedure
    .output(type({ 'success?': 'boolean', 'key?': 'string', 'values?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbacAttributesId: t.procedure
    .input(type({ key: 'string', values: 'string[]' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbacAttributesId: t.procedure.output(type({ 'success?': 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AbacAttributesKeyIsInUse: t.procedure
    .output(type({ 'success?': 'boolean', 'inUse?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesListKeys: t.procedure
    .output(
      type({
        'data?': type(type({ 'key?': 'string', 'label?': 'string' })).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAttributesListAssignable: t.procedure
    .input(type({ 'rid?': 'string' }))
    .output(
      type({
        'attributes?': type(type({ 'key?': 'string', 'values?': 'string[]' })).array(),
        'requiredKeys?': 'string[]',
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacRooms: t.procedure
    .input(
      type({
        'offset?': 'number',
        'count?': 'number',
        'filter?': 'string',
        'filterType?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbacRoomsEvaluateMembership: t.procedure
    .input(
      type({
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacAudit: t.procedure
    .input(
      type({
        'start?': 'string',
        'end?': 'string',
        'actor?': 'string',
        'offset?': 'number',
        'count?': 'number',
        'sort?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AbacPdpHealth: t.procedure
    .output(
      type({
        'available?': type('true').describe('Indicates whether the PDP is available.'),
        'message?': type('string').describe('Health check message.'),
        'success?': type('boolean').describe('Indicates if the request was successful.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsGet: t.procedure
    .input(type({ 'updatedSince?': 'string' }))
    .output(
      type({
        'update?': type(SubscriptionSchema).array(),
        'remove?': type(type({})).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SubscriptionsGetOne: t.procedure
    .input(type({ roomId: 'string' }))
    .output(type({ 'subscription?': SubscriptionSchema, 'success?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsRead: t.procedure
    .input(
      type(type({ roomId: type('string').describe('The room ID.'), 'readThreads?': 'boolean' })).or(
        type({ rid: type('string').describe('The room ID.'), 'readThreads?': 'boolean' }),
      ),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsUnread: t.procedure
    .input(
      type(type({ roomId: type('string').describe('The room ID.') })).or(
        type({
          firstUnreadMessage: type({
            '_id?': type('string').describe('The message ID.'),
            ' _id': 'unknown',
          }),
        }),
      ),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
