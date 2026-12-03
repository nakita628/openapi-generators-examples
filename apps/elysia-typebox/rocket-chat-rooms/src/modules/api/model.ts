import { t, type UnwrapSchema } from 'elysia'
import {
  AttachmentSchema,
  SubscriptionSchema,
  XmppFederationSchema,
} from '../../components/schemas'

export const ApiModel = {
  postApiV1ChannelsCreateHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChannelsCreateBody: t.Object({
    name: t.String({ description: 'The name of the channel.' }),
    members: t.Optional(
      t.Array(t.String(), {
        description: 'An array of the users to be added to the channel when it is created.',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description: 'Set if the channel is read only or not. It is `false` by default.',
      }),
    ),
    excludeSelf: t.Optional(
      t.Boolean({
        description:
          'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
      }),
    ),
    customFields: t.Optional(
      t.Object(
        {},
        {
          description:
            "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
        },
      ),
    ),
    extraData: t.Optional(
      t.Object(
        {
          broadcast: t.Optional(
            t.Boolean({ description: 'Whether the channel should be a broadcast room.' }),
          ),
          encrypted: t.Optional(
            t.Boolean({ description: 'Whether the channel should be encrypted.' }),
          ),
          teamId: t.Optional(
            t.String({
              description:
                'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
            }),
          ),
          topic: t.Optional(t.String({ description: 'The topic of the channel.' })),
          federated: t.Optional(
            t.Boolean({
              description: 'Whether the channel should be federated (Matrix federation).',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
        },
      ),
    ),
  }),
  postApiV1ChannelsCreateResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        customFields: t.Optional(t.Object({})),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsAddAllHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChannelsAddAllBody: t.Object({
    roomId: t.String({ description: "The channel's ID." }),
    activeUsersOnly: t.Optional(
      t.Boolean({ description: 'Add only active users. It is `false` by default.' }),
    ),
  }),
  postApiV1ChannelsAddAllResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        customFields: t.Optional(t.Object({})),
        topic: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        lm: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsAddAllResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsAddLeaderHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsAddLeaderBody: t.Object({
    roomId: t.String({ description: 'The channel ID.' }),
    userId: t.String({ description: 'The ID of the user to be made leader.' }),
  }),
  postApiV1ChannelsAddLeaderResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsAddLeaderResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChannelsAddLeaderResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsAddModeratorHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsAddModeratorBody: t.Object({
    roomId: t.String({ description: 'The channel ID.' }),
    userId: t.String({ description: 'The user ID that you want to set as the moderator.' }),
  }),
  postApiV1ChannelsAddModeratorResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsAddModeratorResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChannelsAddModeratorResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsAddOwnerHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsAddOwnerBody: t.Object({
    roomId: t.String({ description: 'The channel ID.' }),
    userId: t.String({ description: 'The user ID that you want to set as the channel owner.' }),
  }),
  postApiV1ChannelsAddOwnerResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsAddOwnerResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1ChannelsAddOwnerResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsAnonymousreadQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ChannelsAnonymousreadResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          groupable: t.Optional(t.Boolean()),
          blocks: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(t.String()),
                blockId: t.Optional(t.String()),
                callId: t.Optional(t.String()),
                appId: t.Optional(t.String()),
              }),
            ),
          ),
          ts: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          rid: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          urls: t.Optional(t.Array(t.Object({}))),
          mentions: t.Optional(t.Array(t.Object({}))),
          channels: t.Optional(t.Array(t.Object({}))),
          md: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(t.String()),
                value: t.Optional(
                  t.Array(
                    t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                  ),
                ),
              }),
            ),
          ),
          attachments: t.Optional(t.Array(AttachmentSchema)),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsAnonymousreadResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChannelsArchiveHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsArchiveBody: t.Object({
    roomId: t.String({ description: 'The channel ID that you want to archive.' }),
  }),
  postApiV1ChannelsArchiveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsArchiveResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChannelsArchiveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsCloseHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChannelsCloseBody: t.Object({
    roomId: t.String({ description: 'The channel ID that you want to close from your list.' }),
  }),
  postApiV1ChannelsCloseResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsCloseResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsCloseResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsCountersQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
    userId: t.Optional(t.String({ example: 'RtycPC29hqLJfT9xj' })),
  }),
  getApiV1ChannelsCountersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChannelsCountersResponse200: t.Object({
    joined: t.Optional(t.Boolean()),
    members: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unreads: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unreadsFrom: t.Optional(t.String()),
    msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    latest: t.Optional(t.String()),
    userMentions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsCountersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsDeleteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChannelsDeleteBody: t.Object({
    roomId: t.Optional(
      t.String({
        example: 'ByehQjC44FwMeiLbX',
        description: 'Enter the room ID. This parameter is required if no `roomName` is provided.',
      }),
    ),
    roomName: t.Optional(
      t.String({
        example: 'general',
        description: 'Enter the room name. This parameter is required if no `roomId` is provided.',
      }),
    ),
  }),
  postApiV1ChannelsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsFilesQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
    sort: t.Optional(t.Unknown()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    typeGroup: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  getApiV1ChannelsFilesHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1ChannelsFilesResponse200: t.Object({
    files: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          store: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          identify: t.Optional(
            t.Object({
              format: t.Optional(t.String()),
              size: t.Optional(
                t.Object({
                  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
            }),
          ),
          complete: t.Optional(t.Boolean()),
          etag: t.Optional(t.String()),
          path: t.Optional(t.String()),
          progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          token: t.Optional(t.String()),
          uploadedAt: t.Optional(t.String()),
          uploading: t.Optional(t.Boolean()),
          url: t.Optional(t.String()),
          typeGroup: t.Optional(t.String()),
          user: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsHistoryQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
    sort: t.Optional(t.Unknown()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    latest: t.Optional(t.String()),
    oldest: t.Optional(t.String()),
    inclusive: t.Optional(t.Boolean()),
    showThreadMessages: t.Optional(t.Boolean()),
    unreads: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsHistoryHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ChannelsHistoryResponse200: t.Object({
    files: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          store: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          identify: t.Optional(
            t.Object({
              format: t.Optional(t.String()),
              size: t.Optional(
                t.Object({
                  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
            }),
          ),
          complete: t.Optional(t.Boolean()),
          etag: t.Optional(t.String()),
          path: t.Optional(t.String()),
          progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          token: t.Optional(t.String()),
          uploadedAt: t.Optional(t.String()),
          uploading: t.Optional(t.Boolean()),
          url: t.Optional(t.String()),
          typeGroup: t.Optional(t.String()),
          user: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsHistoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsInfoQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
  }),
  getApiV1ChannelsInfoHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ChannelsInfoResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        customFields: t.Optional(t.Object({})),
        topic: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        lm: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsInviteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChannelsInviteBody: t.Object({
    roomId: t.Optional(
      t.String({
        example: 'nSYqWzZ4GsKTX4dyK',
        description: "The channel's ID. This parameter is required if no `roomName` is provided.",
      }),
    ),
    roomName: t.Optional(
      t.String({
        example: 'general',
        description: "The channel's name. This parameter is required if no `roomId` is provided.",
      }),
    ),
    userId: t.Optional(
      t.String({
        example: 'ByehQjC44FwMeiLbX',
        description:
          'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
      }),
    ),
    userIds: t.Optional(
      t.Array(t.String(), {
        example: ['ByehQjC44FwMeiLbX', 'Wq3kLm8TzR2vNpX5d'],
        description:
          'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
      }),
    ),
    username: t.Optional(
      t.String({
        example: 'john.doe',
        description:
          'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
      }),
    ),
    user: t.Optional(
      t.String({
        example: 'john.doe',
        description:
          'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
      }),
    ),
    usernames: t.Optional(
      t.Array(t.String(), {
        example: ['john.doe', 'jane.doe'],
        description:
          'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
      }),
    ),
  }),
  postApiV1ChannelsInviteResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        customFields: t.Optional(t.Object({})),
        description: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        federated: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lm: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            t: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            groupable: t.Optional(t.Boolean()),
            blocks: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  blockId: t.Optional(t.String()),
                  callId: t.Optional(t.String()),
                  appId: t.Optional(t.String()),
                }),
              ),
            ),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            rid: t.Optional(t.String()),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsInviteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1ChannelsInviteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsJoinHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChannelsJoinBody: t.Object({
    roomId: t.String({ description: 'The channel ID.' }),
    joinCode: t.Optional(
      t.String({
        description:
          "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
      }),
    ),
  }),
  postApiV1ChannelsJoinResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        customFields: t.Optional(t.Object({})),
        topic: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        lm: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsJoinResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsKickBody: t.Object({
    roomId: t.String({ description: "The channel's id" }),
    userId: t.String({ description: 'The id of the user to be removed.' }),
  }),
  postApiV1ChannelsKickResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        customFields: t.Optional(t.Object({})),
        topic: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        lm: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsKickResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsLeaveHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChannelsLeaveBody: t.Object({
    roomId: t.Optional(
      t.String({
        example: 'ByehQjC44FwMeiLbX',
        description: 'The channel ID that you want to leave.',
      }),
    ),
  }),
  postApiV1ChannelsLeaveResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsLeaveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsListJoinedQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ChannelsListJoinedHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChannelsListJoinedResponse200: t.Object({
    channels: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          customFields: t.Optional(t.Object({})),
          description: t.Optional(t.String()),
          broadcast: t.Optional(t.Boolean()),
          encrypted: t.Optional(t.Boolean()),
          federated: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          ts: t.Optional(t.String()),
          ro: t.Optional(t.Boolean()),
          default: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          lm: t.Optional(t.String()),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              t: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              groupable: t.Optional(t.Boolean()),
              blocks: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    blockId: t.Optional(t.String()),
                    callId: t.Optional(t.String()),
                    appId: t.Optional(t.String()),
                  }),
                ),
              ),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              rid: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(t.Array(t.Object({}))),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
              md: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    value: t.Optional(
                      t.Array(
                        t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          topic: t.Optional(t.String()),
          muted: t.Optional(t.Array(t.Object({}))),
          unmuted: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsListJoinedResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsListQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  getApiV1ChannelsListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ChannelsListResponse200: t.Object({
    channels: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          customFields: t.Optional(t.Object({})),
          topic: t.Optional(t.String()),
          broadcast: t.Optional(t.Boolean()),
          encrypted: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          ts: t.Optional(t.String()),
          ro: t.Optional(t.Boolean()),
          default: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              rid: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(t.Array(t.Object({}))),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
              md: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    value: t.Optional(
                      t.Array(
                        t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                      ),
                    ),
                  }),
                ),
              ),
              groupable: t.Optional(t.Boolean()),
              blocks: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    text: t.Optional(
                      t.Object({ type: t.Optional(t.String()), text: t.Optional(t.String()) }),
                    ),
                    blockId: t.Optional(t.String()),
                    appId: t.Optional(t.String()),
                    elements: t.Optional(
                      t.Array(
                        t.Object({
                          type: t.Optional(t.String()),
                          text: t.Optional(t.String()),
                          emoji: t.Optional(t.Boolean()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              editedAt: t.Optional(t.String()),
              editedBy: t.Optional(
                t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
              ),
            }),
          ),
          lm: t.Optional(t.String()),
          description: t.Optional(t.String()),
          federated: t.Optional(t.Boolean()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsMembersQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
    status: t.Optional(t.Array(t.String(), { example: "['online', 'away']" })),
    filter: t.Optional(t.String({ example: 'my-nickname' })),
    sort: t.Optional(t.Unknown()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1ChannelsMembersHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ChannelsMembersResponse200: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          status: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          name: t.Optional(t.String()),
          nickname: t.Optional(t.String()),
          avatarETag: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsMembersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsMessagesQuery: t.Object({
    roomId: t.String(),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mentionIds: t.Optional(t.String()),
    starredIds: t.Optional(t.String()),
    pinned: t.Optional(t.String()),
  }),
  getApiV1ChannelsMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChannelsMessagesResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          _updatedAt: t.Optional(t.String()),
          urls: t.Optional(t.Array(t.Object({}))),
          mentions: t.Optional(t.Array(t.Object({}))),
          channels: t.Optional(t.Array(t.Object({}))),
          md: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(t.String()),
                value: t.Optional(
                  t.Array(
                    t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                  ),
                ),
              }),
            ),
          ),
          replies: t.Optional(t.Array(t.String())),
          tcount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tlm: t.Optional(t.String()),
          attachments: t.Optional(t.Array(AttachmentSchema)),
          editedAt: t.Optional(t.String()),
          editedBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          reactions: t.Optional(t.Object({})),
          t: t.Optional(t.String()),
          _hidden: t.Optional(t.Boolean()),
          parent: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsModeratorsQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
  }),
  getApiV1ChannelsModeratorsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChannelsModeratorsResponse200: t.Object({
    moderators: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          name: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsModeratorsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsOnlineQuery: t.Object({ _id: t.String({ example: '5HmCfpoB7jp2uibTC' }) }),
  getApiV1ChannelsOnlineHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ChannelsOnlineResponse200: t.Object({
    online: t.Optional(
      t.Array(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsOnlineResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsOpenHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChannelsOpenBody: t.Object({ roomId: t.String({ description: "The channel's ID." }) }),
  postApiV1ChannelsOpenResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsOpenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsRemoveLeaderHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsRemoveLeaderBody: t.Object({
    roomId: t.String({ description: "The channel's id" }),
    userId: t.String({ description: "The user's id" }),
  }),
  postApiV1ChannelsRemoveLeaderResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsRemoveLeaderResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChannelsRemoveLeaderResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsRemoveModeratorHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsRemoveModeratorBody: t.Object({
    roomId: t.String({ description: "The channel's id" }),
    userId: t.String({ description: "The user's id" }),
  }),
  postApiV1ChannelsRemoveModeratorResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsRemoveModeratorResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1ChannelsRemoveModeratorResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsRemoveOwnerHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsRemoveOwnerBody: t.Object({
    roomId: t.String({ description: "The channel's id" }),
    userId: t.String({ description: "The user's id" }),
  }),
  postApiV1ChannelsRemoveOwnerResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsRemoveOwnerResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  posApiV1ChannelsRenameHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  posApiV1ChannelsRenameBody: t.Object({
    roomId: t.String({ description: "The channel's ID." }),
    name: t.String({
      description: 'The new name of the channel. It can not be the same as the current name.',
    }),
  }),
  posApiV1ChannelsRenameResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  posApiV1ChannelsRenameResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({ method: t.Optional(t.String()), action: t.Optional(t.String()) }),
    ),
  }),
  posApiV1ChannelsRenameResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsRolesQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
  }),
  getApiV1ChannelsRolesResponse200: t.Object({
    roles: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          roles: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsRolesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsSetAnnouncementHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1ChannelsSetAnnouncementBody: t.Object({
    roomId: t.String({ description: "The channel's id" }),
    announcement: t.String({ description: 'The announcement to set for the channel.' }),
  }),
  postApiV1ChannelsSetAnnouncementResponse200: t.Object({
    announcement: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsSetAnnouncementResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsSetCustomFieldsHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1ChannelsSetCustomFieldsBody: t.Object({
    roomId: t.String({
      description:
        "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
    }),
    customFields: t.Object(
      { organization: t.Optional(t.String()) },
      { description: 'The custom fields to set for the channel.' },
    ),
  }),
  postApiV1ChannelsSetCustomFieldsResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        customFields: t.Optional(t.Object({ organization: t.Optional(t.String()) })),
        topic: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        lm: t.Optional(t.String()),
        announcement: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsSetCustomFieldsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsSetDefaultHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsSetDefaultBody: t.Object({
    roomId: t.String({ description: 'The channel ID.' }),
    default: t.Boolean({ description: 'Boolean of whether the room is default or not.' }),
  }),
  postApiV1ChannelsSetDefaultResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        joinCodeRequired: t.Optional(t.Boolean()),
        muted: t.Optional(t.Array(t.Object({}))),
        default: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsSetDefaultResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsSetDescriptionHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsSetDescriptionBody: t.Object({
    roomId: t.String({ description: 'The channel ID.' }),
    description: t.String({ description: 'The description to set for the channel.' }),
  }),
  postApiV1ChannelsSetDescriptionResponse200: t.Object({
    description: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsSetDescriptionResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsSetJoinCodeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsSetJoinCodeBody: t.Object({
    roomId: t.String({ description: "The channel's ID." }),
    joinCode: t.String({
      description: 'The join code that will be required for any user to join this channel.',
    }),
  }),
  postApiV1ChannelsSetJoinCodeResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        customFields: t.Optional(t.Object({ organization: t.Optional(t.String()) })),
        topic: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        lm: t.Optional(t.String()),
        announcement: t.Optional(t.String()),
        description: t.Optional(t.String()),
        joinCodeRequired: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsSetJoinCodeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsSetPurposeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsSetPurposeBody: t.Object({
    roomId: t.String({ description: "The channel's id" }),
    purpose: t.String({ description: 'The description to set for the channel.' }),
  }),
  postApiV1ChannelsSetPurposeResponse200: t.Object({
    purpose: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsSetPurposeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsSetReadOnlyHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsSetReadOnlyBody: t.Object({
    roomId: t.String({ description: 'The channel ID.' }),
    readOnly: t.Boolean({ description: 'Boolean of whether the room is read-only or not.' }),
  }),
  postApiV1ChannelsSetReadOnlyResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        joinCodeRequired: t.Optional(t.Boolean()),
        muted: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsSetReadOnlyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsSetTopicHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsSetTopicBody: t.Object({
    roomId: t.String({ description: "The channel's ID." }),
    topic: t.String({ description: "The channel's topic" }),
  }),
  postApiV1ChannelsSetTopicResponse200: t.Object({
    topic: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsSetTopicResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsSetTypeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsSetTypeBody: t.Object({
    roomId: t.String({
      description:
        "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
    }),
    type: t.String({
      description:
        "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
    }),
  }),
  postApiV1ChannelsSetTypeResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        joinCodeRequired: t.Optional(t.Boolean()),
        muted: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsSetTypeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({ method: t.Optional(t.String()), action: t.Optional(t.String()) }),
    ),
  }),
  postApiV1ChannelsSetTypeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsUnarchiveHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsUnarchiveBody: t.Object({
    roomId: t.Optional(
      t.String({
        example: 'ByehQjC44FwMeiLbX',
        description: 'The channel ID that you want to unarchive.',
      }),
    ),
  }),
  postApiV1ChannelsUnarchiveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChannelsUnarchiveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsGetAllUserMentionsByChannelQuery: t.Object({
    roomId: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ChannelsGetAllUserMentionsByChannelHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChannelsGetAllUserMentionsByChannelResponse200: t.Object({
    mentions: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          _updatedAt: t.Optional(t.String()),
          urls: t.Optional(t.Array(t.Object({}))),
          mentions: t.Optional(
            t.Array(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
                type: t.Optional(t.String()),
              }),
            ),
          ),
          channels: t.Optional(t.Array(t.Object({}))),
          md: t.Optional(
            t.Array(
              t.Object({
                type: t.Optional(t.String()),
                value: t.Optional(
                  t.Array(
                    t.Object({
                      type: t.Optional(t.String()),
                      value: t.Optional(
                        t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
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
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsGetAllUserMentionsByChannelResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChannelsGetIntegrationsQuery: t.Object({
    roomId: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1ChannelsGetIntegrationsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChannelsGetIntegrationsResponse200: t.Object({
    integrations: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          enabled: t.Optional(t.Boolean()),
          username: t.Optional(t.String()),
          alias: t.Optional(t.String()),
          avatar: t.Optional(t.String()),
          name: t.Optional(t.String()),
          triggerWords: t.Optional(t.Array(t.String())),
          urls: t.Optional(t.Array(t.String())),
          token: t.Optional(t.String()),
          script: t.Optional(t.String()),
          scriptEnabled: t.Optional(t.Boolean()),
          impersonateUser: t.Optional(t.Boolean()),
          scriptCompiled: t.Optional(t.String()),
          scriptError: t.Optional(t.String()),
          type: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          channel: t.Optional(t.Array(t.Object({}))),
          _createdAt: t.Optional(t.String()),
          _createdBy: t.Optional(
            t.Object({ username: t.Optional(t.String()), _id: t.Optional(t.String()) }),
          ),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChannelsGetIntegrationsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsConvertToTeamHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChannelsConvertToTeamBody: t.Union([t.Unknown(), t.Unknown()]),
  postApiV1ChannelsConvertToTeamResponse200: t.Object({
    team: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        createdAt: t.Optional(t.String()),
        createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _updatedAt: t.Optional(t.String()),
        roomId: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChannelsConvertToTeamResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChannelsConvertToTeamResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsSaveNotificationHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1RoomsSaveNotificationBody: t.Object({
    roomId: t.String({ description: "The channel's id" }),
    notifications: t.Object(
      {
        desktopNotifications: t.Optional(
          t.String({
            description:
              'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
          }),
        ),
        disableNotifications: t.Optional(
          t.String({
            description:
              "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
          }),
        ),
        emailNotifications: t.Optional(
          t.String({
            description:
              'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
          }),
        ),
        audioNotificationValue: t.Optional(
          t.String({ description: 'The value for audio notification sound.' }),
        ),
        desktopNotificationDuration: t.Optional(
          t.String({ description: 'The value for desktop notification duration.' }),
        ),
        audioNotifications: t.Optional(
          t.String({
            description:
              'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
          }),
        ),
        unreadAlert: t.Optional(
          t.String({
            description:
              'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
          }),
        ),
        hideUnreadStatus: t.Optional(
          t.String({
            description:
              'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
          }),
        ),
        mobilePushNotifications: t.Optional(
          t.String({
            description:
              'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
          }),
        ),
      },
      { description: 'The object that contains the following parameters.' },
    ),
  }),
  postApiV1RoomsSaveNotificationResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RoomsSaveNotificationResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsSaveDraftHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1RoomsSaveDraftBody: t.Object(
    {
      rid: t.String({ minLength: 1, description: 'The room ID.' }),
      draft: t.String({ description: 'The draft text. Send an empty string to clear the draft.' }),
      tmid: t.Optional(
        t.String({
          pattern: '^[^.$]+$',
          minLength: 1,
          description:
            "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postApiV1RoomsSaveDraftResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RoomsSaveDraftResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsSaveDraftResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAdminRoomsQuery: t.Object({
    types: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  getApiV1RoomsAdminRoomsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1RoomsAdminRoomsResponse200: t.Object({
    rooms: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          description: t.Optional(t.String()),
          broadcast: t.Optional(t.Boolean()),
          federated: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          ro: t.Optional(t.Boolean()),
          default: t.Optional(t.Boolean()),
          topic: t.Optional(t.String()),
          announcement: t.Optional(t.String()),
          customFields: t.Optional(
            t.Object({}, { description: 'The custom fields set on the room.' }),
          ),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsAdminRoomsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsCleanHistoryHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1RoomsCleanHistoryBody: t.Object({
    roomId: t.String({ description: 'The room ID.' }),
    latest: t.String({ description: 'The end of time range of messages.' }),
    oldest: t.String({ description: 'The start of the time range of messages.' }),
    inclusive: t.Optional(
      t.Boolean({
        description:
          'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
      }),
    ),
    excludePinned: t.Optional(
      t.Boolean({
        description: 'Whether pinned messages should be deleted. By default, the value is false.',
      }),
    ),
    filesOnly: t.Optional(
      t.Boolean({
        description:
          'Whether to only delete files and keep messages intact. By default, the value is false.',
      }),
    ),
    users: t.Optional(
      t.Array(t.String(), {
        description:
          'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The amount of messages to prune. By default, the value is 0 (all).',
      }),
    ),
    ignoreDiscussion: t.Optional(
      t.Boolean({
        description: "If true, discussions aren't pruned. By default, the value is false.",
        default: false,
      }),
    ),
    ignoreDiscussionOrigin: t.Optional(
      t.Boolean({
        description:
          'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
        default: false,
      }),
    ),
    ignoreThreads: t.Optional(
      t.Boolean({
        description: "If true, threads aren't pruned. By default, the value is false.",
        default: false,
      }),
    ),
  }),
  getApiV1RoomsCleanHistoryResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getApiV1RoomsCleanHistoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsHistoryQuery: t.Object({
    roomId: t.String(),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 20 })),
    previous: t.Optional(t.String()),
    next: t.Optional(t.String()),
    aroundId: t.Optional(t.String()),
    lastSeen: t.Optional(t.Date()),
    showThreadMessages: t.Optional(t.Boolean({ default: true })),
  }),
  getApiV1RoomsHistoryHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1RoomsHistoryResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          _updatedAt: t.Optional(t.String()),
          mentions: t.Optional(t.Array(t.Object({}))),
          channels: t.Optional(t.Array(t.Object({}))),
        }),
        { description: 'The messages, ordered newest first.' },
      ),
    ),
    cursor: t.Optional(
      t.Object({
        next: t.Optional(
          t.Union([
            t.String({
              description: 'The cursor for newer messages, or `null` if there are none.',
            }),
            t.Null(),
          ]),
        ),
        previous: t.Optional(
          t.Union([
            t.String({
              description: 'The cursor for older messages, or `null` if there are none.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
    firstUnread: t.Optional(
      t.Object(
        {},
        {
          description:
            'The oldest unread message that was not loaded in this response. Returned only when `lastSeen` is provided and unread messages exist beyond the returned messages.',
        },
      ),
    ),
    unreadNotLoaded: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of unread messages newer than `lastSeen` that were not loaded in this response.',
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsHistoryResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1RoomsHistoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsHistoryResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsHistoryResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsInfoQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
  }),
  getApiV1RoomsInfoHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1RoomsInfoResponse200: t.Object({
    room: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        t: t.Optional(t.String()),
        name: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.Object({}))),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        _updatedAt: t.Optional(t.String()),
        u: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        default: t.Optional(t.Boolean()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            t: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            alias: t.Optional(t.Union([t.String(), t.Null()])),
            attachments: t.Optional(t.Array(t.Object({}))),
            file: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                name: t.Optional(t.String()),
                type: t.Optional(t.String()),
              }),
            ),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            groupable: t.Optional(t.Boolean()),
            drid: t.Optional(t.String()),
            _updatedAt: t.Optional(t.String()),
          }),
        ),
        lm: t.Optional(t.String()),
      }),
    ),
    classificationBanner: t.Optional(
      t.Object(
        {
          style: t.Optional(t.Literal('classic')),
          uppercase: t.Optional(t.Boolean()),
          monospace: t.Optional(t.Boolean()),
          text: t.Optional(t.String({ description: 'The banner text shown in the room.' })),
          segments: t.Optional(
            t.Array(
              t.Object({
                attrId: t.Optional(
                  t.String({
                    description: 'The `id` of the attribute entry in the banner configuration.',
                  }),
                ),
                text: t.Optional(t.String()),
              }),
              {
                description:
                  'One entry per attribute shown in the banner of an ABAC-managed room. Empty for a banner from the non-ABAC banner list.',
              },
            ),
          ),
          backgroundColor: t.Optional(
            t.String({ description: 'The banner background color, in `#RRGGBB` format.' }),
          ),
          color: t.Optional(
            t.String({ description: 'The banner text color, in `#RRGGBB` format.' }),
          ),
        },
        {
          description:
            'The classification banner that applies to the room. Present only when a configured banner applies. Contains the resolved banner only, not the banner configuration.',
        },
      ),
    ),
    abacRequiredAttributes: t.Optional(
      t.Array(t.String(), {
        description:
          'Attribute keys required in every ABAC room. Present only while ABAC enforcement across all workspace rooms is on.',
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1RoomsInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsGetDiscussionsQuery: t.Object({
    roomName: t.Optional(t.String()),
    roomId: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  getApiV1RoomsGetDiscussionsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1RoomsGetDiscussionsResponse200: t.Object({
    discussions: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          topic: t.Optional(t.String()),
          prid: t.Optional(t.String()),
          encrypted: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          ts: t.Optional(t.String()),
          ro: t.Optional(t.Boolean()),
          default: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              rid: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(t.Array(t.Object({}))),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
              md: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    value: t.Optional(
                      t.Array(
                        t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsGetDiscussionsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsGetQuery: t.Object({ updatedSince: t.Optional(t.String()) }),
  getApiV1RoomsGetHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1RoomsGetResponse200: t.Object({
    update: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          t: t.Optional(t.String()),
          name: t.Optional(t.String()),
          usernames: t.Optional(t.Array(t.String())),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          _updatedAt: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          default: t.Optional(t.Boolean()),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              t: t.Optional(t.String()),
              rid: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              alias: t.Optional(t.Union([t.String(), t.Null()])),
              attachments: t.Optional(t.Array(AttachmentSchema)),
              file: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                  type: t.Optional(t.String()),
                }),
              ),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              groupable: t.Optional(t.Boolean()),
              drid: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(
                t.Array(t.Object({ url: t.Optional(t.String()), meta: t.Optional(t.Object({})) })),
              ),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
              md: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    value: t.Optional(
                      t.Array(
                        t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: t.Optional(t.String()),
          uids: t.Optional(t.Array(t.String())),
          ro: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
        }),
      ),
    ),
    remove: t.Optional(t.Array(t.Object({}))),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsGetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsJoinHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1RoomsJoinBody: t.Union([
    t.Object(
      {
        roomId: t.String({
          example: 'ByehQjC44FwMeiLbX',
          description: 'The ID of the room to join. Provide either `roomId` or `roomName`.',
        }),
        joinCode: t.Optional(
          t.String({
            example: '1234',
            description:
              "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        roomName: t.String({
          example: 'general',
          description: 'The name of the room to join. Provide either `roomId` or `roomName`.',
        }),
        joinCode: t.Optional(
          t.String({
            example: '1234',
            description:
              "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ]),
  postApiV1RoomsJoinResponse200: t.Object({
    room: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1RoomsJoinResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsJoinResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsLeaveHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1RoomsLeaveBody: t.Object({
    roomId: t.Optional(
      t.String({
        example: 'ByehQjC44FwMeiLbX',
        description: 'The room ID that you want to leave.',
      }),
    ),
  }),
  postApiV1RoomsLeaveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RoomsLeaveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsDeleteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1RoomsDeleteBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description: 'The room ID that you want to delete.',
    }),
  }),
  getApiV1RoomsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getApiV1RoomsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsFavoriteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1RoomsFavoriteBody: t.Object({
    roomId: t.String({
      description:
        "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
    }),
    favorite: t.Boolean({ description: 'A boolean to mark the room as favourite or not.' }),
  }),
  postApiV1RoomsFavoriteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RoomsFavoriteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAutocompleteAvailableForTeamsQuery: t.Object({ name: t.String() }),
  getApiV1RoomsAutocompleteAvailableForTeamsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1RoomsAutocompleteAvailableForTeamsResponse200: t.Object({
    items: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsAutocompleteAvailableForTeamsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateQuery: t.Object({
    selector: t.String({ example: '{"name":"ran"}' }),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateResponse200: t.Object({
    items: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAutocompleteAdminRoomsQuery: t.Object({
    selector: t.String({ example: '{"name":"ran"}' }),
  }),
  getApiV1RoomsAutocompleteAdminRoomsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1RoomsAutocompleteAdminRoomsResponse200: t.Object({
    items: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsAutocompleteAdminRoomsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAutocompleteAdminRoomsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAdminRoomsGetRoomQuery: t.Object({ rid: t.String() }),
  getApiV1RoomsAdminRoomsGetRoomHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1RoomsAdminRoomsGetRoomResponse200: t.Object({
    _id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    fname: t.Optional(t.String()),
    t: t.Optional(t.String()),
    msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
    ro: t.Optional(t.Boolean()),
    default: t.Optional(t.Boolean()),
    customFields: t.Optional(t.Object({}, { description: 'The custom fields set on the room.' })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsAdminRoomsGetRoomResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAdminRoomsGetRoomResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsSaveRoomSettingsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1RoomsSaveRoomSettingsBody: t.Object({
    rid: t.String({ description: 'The room ID.' }),
    roomName: t.Optional(t.String({ description: 'The name of the room.' })),
    roomDescription: t.Optional(t.String({ description: 'The description of the room.' })),
    roomAvatar: t.Optional(t.String({ description: 'The base64 image.' })),
    featured: t.Optional(t.Boolean({ description: 'Whether the room is featured or not.' })),
    roomTopic: t.Optional(t.String({ description: 'The topic of the room.' })),
    roomAnnouncement: t.Optional(t.String({ description: 'The announcement of the room.' })),
    roomCustomFields: t.Optional(
      t.Object({}, { description: 'An object of the custom fields of the room.' }),
    ),
    roomType: t.Optional(
      t.String({
        description:
          'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
      }),
    ),
    readOnly: t.Optional(t.Boolean({ description: 'Whether the room is read-only or not.' })),
    reactWhenReadOnly: t.Optional(
      t.Boolean({ description: 'Whether users can react when the room is read-only.' }),
    ),
    systemMessages: t.Optional(
      t.Array(t.String(), { description: 'The system messages that the room supports.' }),
    ),
    default: t.Optional(t.Boolean({ description: 'Whether the room is the default room or not.' })),
    joinCode: t.Optional(t.String({ description: 'The join code of the room.' })),
    streamingOptions: t.Optional(
      t.Object({}, { description: 'The streaming options of the room.' }),
    ),
    retentionEnabled: t.Optional(
      t.Boolean({ description: 'Whether retention is enabled for the room or not.' }),
    ),
    retentionMaxAge: t.Optional(
      t.String({
        description: 'The maximum age (in days) of messages to be retained in the room.',
      }),
    ),
    retentionExcludePinned: t.Optional(
      t.Boolean({ description: 'Whether to exclude pinned messages from retention or not.' }),
    ),
    retentionFilesOnly: t.Optional(
      t.Boolean({ description: 'Whether to retain only files in the room or not.' }),
    ),
    retentionIgnoreThreads: t.Optional(
      t.Boolean({ description: 'Whether to ignore threads when retaining messages or not.' }),
    ),
    retentionOverrideGlobal: t.Optional(
      t.Boolean({
        description: 'Whether to override the global retention settings for the room or not.',
      }),
    ),
    encrypted: t.Optional(t.Boolean({ description: 'Whether the room is encrypted or not.' })),
    favorite: t.Optional(
      t.Object(
        {},
        {
          description:
            'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
        },
      ),
    ),
    sidepanel: t.Optional(
      t.Object(
        {
          items: t.Optional(
            t.Array(t.String({ example: '["discussions", "channels"]' }), {
              description: 'The options are `discussions` and `channels`.',
            }),
          ),
        },
        {
          description: "List the team's channels or discussions to be displayed in the sidepanel.",
        },
      ),
    ),
  }),
  postApiV1RoomsSaveRoomSettingsResponse200: t.Object({
    rid: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1RoomsSaveRoomSettingsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({ method: t.Optional(t.String()), action: t.Optional(t.String()) }),
    ),
  }),
  postApiV1RoomsSaveRoomSettingsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsNameExistsQuery: t.Object({ roomName: t.String() }),
  getApiV1RoomsNameExistsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1RoomsNameExistsResponse200: t.Object({
    exists: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsNameExistsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1RoomsNameExistsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsAutocompleteChannelAndPrivateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1RoomsAutocompleteChannelAndPrivateBody: t.Object({
    rid: t.String({ description: 'The room Id.' }),
    action: t.String({ description: 'It can either be archive or otherwise unarchived.' }),
  }),
  postApiV1RoomsAutocompleteChannelAndPrivateResponse200: t.Object({
    success: t.Optional(t.Boolean()),
  }),
  postApiV1RoomsAutocompleteChannelAndPrivateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1RoomsAutocompleteChannelAndPrivateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsExportHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1RoomsExportBody: t.Object({
    rid: t.String({ description: 'The room ID.' }),
    type: t.String({
      description:
        'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
    }),
    dateFrom: t.Optional(
      t.String({
        description:
          'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
      }),
    ),
    dateTo: t.Optional(
      t.String({
        description:
          'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
      }),
    ),
    format: t.Optional(
      t.String({
        description:
          'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
      }),
    ),
    toUsers: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
      }),
    ),
    toEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
      }),
    ),
    messages: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
      }),
    ),
    subject: t.Optional(
      t.String({ description: 'The subject of the email. It is required if `type` is `email`. ' }),
    ),
  }),
  postApiV1RoomsExportResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RoomsExportResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsExportResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsExportResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsMuteUserHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1RoomsMuteUserBody: t.Object({
    userId: t.String({
      example: 'CkCPNfjfhiwWLqC',
      description:
        'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
    }),
    roomId: t.String({ example: 'JZ8Y2dLfYhsg323Rf', description: 'The room ID.' }),
  }),
  postApiV1RoomsMuteUserResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RoomsMuteUserResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsMuteUserResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsUnmuteUserHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1RoomsUnmuteUserBody: t.Object({
    userId: t.String({
      example: 'CkCPNfjfhiwWLqC',
      description: 'The user that you want to unmute. Alternatively, use the `username` parameter.',
    }),
    roomId: t.String({ example: 'JZ8Y2dLfYhsg323Rf', description: 'The room ID.' }),
  }),
  postApiV1RoomsUnmuteUserResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RoomsUnmuteUserResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsUnmuteUserResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsCreateDiscussionHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1RoomsCreateDiscussionBody: t.Object({
    prid: t.String({ description: 'Parent room ID of the discussion.' }),
    t_name: t.String({ description: 'Discussion name.' }),
    users: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
      }),
    ),
    pmid: t.Optional(
      t.String({ description: 'Parent message ID (if the discussion comes from a message).' }),
    ),
    reply: t.Optional(t.String({ description: 'The reply of the discussion.' })),
  }),
  postApiV1RoomsCreateDiscussionResponse200: t.Object({
    discussion: t.Optional(
      t.Object({
        rid: t.Optional(t.String()),
        name: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        topic: t.Optional(t.String()),
        prid: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        _id: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1RoomsCreateDiscussionResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1RoomsCreateDiscussionResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsImagesQuery: t.Object({
    roomId: t.String({ example: '6630e42b72f069422b1022c1' }),
    startingFromId: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1RoomsImagesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1RoomsImagesResponse200: t.Object({
    files: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          store: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          identify: t.Optional(
            t.Object({
              format: t.Optional(t.String()),
              size: t.Optional(
                t.Object({
                  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
            }),
          ),
          complete: t.Optional(t.Boolean()),
          etag: t.Optional(t.String()),
          path: t.Optional(t.String()),
          progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          token: t.Optional(t.String()),
          uploadedAt: t.Optional(t.String()),
          uploading: t.Optional(t.Boolean()),
          url: t.Optional(t.String()),
          typeGroup: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsImagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1RoomsImagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AuditRoomsMembersQuery: t.Object({
    roomId: t.String({ example: '66cd971f6fcbb8e8b3cf8e69' }),
    filter: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1AuditRoomsMembersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1AuditRoomsMembersResponse200: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          status: t.Optional(t.String()),
          name: t.Optional(t.String()),
          username: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1AuditRoomsMembersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1AuditRoomsMembersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AuditRoomsMembersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1RoomsMembersOrderedByRoleQuery: t.Object({
    roomId: t.String({ example: '66cd971f6fcbb8e8b3cf8e69' }),
    roomName: t.Optional(t.String({ example: 'test-team' })),
    filter: t.Optional(t.String({ example: 'user' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    status: t.Optional(t.Array(t.String())),
  }),
  getApiV1RoomsMembersOrderedByRoleHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1RoomsMembersOrderedByRoleResponse200: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          status: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          name: t.Optional(t.String()),
          roles: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsMembersOrderedByRoleResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1RoomsMembersOrderedByRoleResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsMembersOrderedByRoleResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1TeamsCreateHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1TeamsCreateBody: t.Object({
    name: t.String({ description: 'The team name.' }),
    type: t.UnionEnum([0, 1], {
      description:
        'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
      default: undefined,
    }),
    members: t.Optional(
      t.Array(t.String(), { description: 'The user IDs to add to the team when it is created.' }),
    ),
    room: t.Optional(
      t.Object({
        id: t.Optional(
          t.String({ description: "The ID of an existing room to use as the team's main room." }),
        ),
        readOnly: t.Optional(t.Boolean()),
      }),
    ),
    sidepanel: t.Optional(
      t.Object(
        {
          items: t.Optional(
            t.Array(t.String({ example: '["discussions", "channels"]' }), {
              description: 'The options are `discussions` and `channels`.',
            }),
          ),
        },
        {
          description: "List the team's channels or discussions to be displayed in the sidepanel.",
        },
      ),
    ),
    owner: t.Optional(t.String({ description: 'Set the owner of the team.' })),
    abacAttributes: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        example: { clearance: ['secret'] },
        description:
          'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
      }),
    ),
  }),
  postApiV1TeamsCreateResponse200: t.Object({
    team: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        createdAt: t.Optional(t.String()),
        createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _updatedAt: t.Optional(t.String()),
        roomId: t.Optional(t.String()),
      }),
    ),
    skippedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          "Usernames of the requested members who were not added because they do not meet the team's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1TeamsCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({}, { description: 'Present only when a specific attribute or cause is at fault.' }),
    ),
  }),
  postApiV1TeamsCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsCreateResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1TeamsListAllQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1TeamsListAllHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1TeamsListAllResponse200: t.Object({
    teams: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          createdAt: t.Optional(t.String()),
          createdBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          _updatedAt: t.Optional(t.String()),
          roomId: t.Optional(t.String()),
          rooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          numberOfUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1TeamsListAllResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1TeamsListQuery: t.Object({
    sort: t.Optional(t.Unknown()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1TeamsListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1TeamsListResponse200: t.Object({
    teams: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          createdAt: t.Optional(t.String()),
          createdBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          _updatedAt: t.Optional(t.String()),
          roomId: t.Optional(t.String()),
          rooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          numberOfUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1TeamsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1TeamsInfoQuery: t.Object({
    teamId: t.Optional(t.String()),
    teamName: t.Optional(t.String()),
  }),
  getApiV1TeamsInfoHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1TeamsInfoResponse200: t.Object({
    teamInfo: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        createdAt: t.Optional(t.String()),
        createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _updatedAt: t.Optional(t.String()),
        roomId: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1TeamsInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsUpdateHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1TeamsUpdateBody: t.Object({
    teamId: t.String({ description: 'The team ID.' }),
    data: t.Object(
      { name: t.Optional(t.String()), type: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
      { description: 'The new team name and type (0 - public, 1 - private).' },
    ),
  }),
  postApiV1TeamsUpdateResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1TeamsUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1TeamsUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsAddMembersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1TeamsAddMembersBody: t.Object({
    teamId: t.String({
      description:
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
    }),
    members: t.Array(
      t.Object({
        userId: t.Optional(t.String()),
        roles: t.Optional(
          t.Array(t.String(), {
            description:
              "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
          }),
        ),
      }),
      { description: 'The users (IDs and roles) to add to the team.' },
    ),
  }),
  postApiV1TeamsAddMembersResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1TeamsAddMembersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1TeamsAddMembersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsAddMembersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsUpdateMembersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1TeamsUpdateMembersBody: t.Object({
    teamId: t.String({
      description:
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
    }),
    member: t.Object(
      {
        userId: t.Optional(t.String({ description: 'Enter the user ID.' })),
        roles: t.Optional(
          t.Array(t.Unknown(), {
            description:
              "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
          }),
        ),
      },
      { description: 'The users (IDs and roles) to add or update in the team.' },
    ),
  }),
  postApiV1TeamsUpdateMembersResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1TeamsUpdateMembersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1TeamsUpdateMembersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsUpdateMembersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1TeamsMembersQuery: t.Object({
    teamName: t.Optional(t.String()),
    teamId: t.Optional(t.String()),
    name: t.Optional(t.String()),
    username: t.Optional(t.String()),
    status: t.Optional(t.Array(t.String())),
  }),
  getApiV1TeamsMembersHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1TeamsMembersResponse200: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          user: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
              status: t.Optional(t.String()),
              settings: t.Optional(
                t.Object({
                  preferences: t.Optional(t.Object({ themeAppearence: t.Optional(t.String()) })),
                  profile: t.Optional(t.Object({})),
                }),
              ),
            }),
          ),
          roles: t.Optional(t.Array(t.String())),
          createdBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          createdAt: t.Optional(t.String()),
        }),
      ),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1TeamsMembersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsLeaveHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1TeamsLeaveBody: t.Object({
    teamId: t.String({
      description:
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
    }),
    rooms: t.Array(t.String(), { description: 'The team room IDs to remove the user from.' }),
  }),
  postApiV1TeamsLeaveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1TeamsLeaveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsRemoveMemberHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1TeamsRemoveMemberBody: t.Object({
    teamId: t.String({
      description:
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
    }),
    userId: t.String({ description: 'The user ID to remove from the team.' }),
    rooms: t.Optional(
      t.Array(t.String(), {
        description: 'The rooms (IDs) from which the user should be removed.',
      }),
    ),
  }),
  postApiV1TeamsRemoveMemberResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1TeamsRemoveMemberResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsDeleteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1TeamsDeleteBody: t.Object({
    teamName: t.Optional(
      t.String({
        description: 'Enter the team name. This parameter is required if `teamId` is not provided.',
      }),
    ),
    teamId: t.Optional(
      t.String({
        description: 'Enter the team ID. This parameter is required if `teamName` is not provided.',
      }),
    ),
    roomsToRemove: t.Optional(
      t.Array(t.String({ example: '8dugqGhuRvCBLdZft' }), {
        description: 'The room IDs to delete along with the team.',
      }),
    ),
  }),
  postApiV1TeamsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1TeamsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1TeamsAutocompleteQuery: t.Object({ name: t.String() }),
  getApiV1TeamsAutocompleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1TeamsAutocompleteResponse200: t.Object({
    teams: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          t: t.Optional(t.String()),
          teamId: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1TeamsAutocompleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsConvertToChannelHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1TeamsConvertToChannelBody: t.Object({
    teamId: t.String({ description: 'The team ID that you want to convert to a channel.' }),
  }),
  postApiV1TeamsConvertToChannelResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1TeamsConvertToChannelResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsConvertToChannelResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsAddRoomsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1TeamsAddRoomsBody: t.Object({
    teamId: t.String({
      description:
        "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
    }),
    rooms: t.Array(t.String(), { description: 'The IDs of the rooms to be added to the team.' }),
  }),
  postApiV1TeamsAddRoomsResponse200: t.Object({
    rooms: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          customFields: t.Optional(t.Object({})),
          description: t.Optional(t.String()),
          broadcast: t.Optional(t.Boolean()),
          encrypted: t.Optional(t.Boolean()),
          federated: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          ts: t.Optional(t.String()),
          ro: t.Optional(t.Boolean()),
          default: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          lm: t.Optional(t.String()),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              t: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              groupable: t.Optional(t.Boolean()),
              blocks: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    blockId: t.Optional(t.String()),
                    callId: t.Optional(t.String()),
                    appId: t.Optional(t.String()),
                  }),
                ),
              ),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              rid: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(t.Array(t.Object({}))),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          teamId: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1TeamsAddRoomsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsAddRoomsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsRemoveRoomHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1TeamsRemoveRoomBody: t.Object({
    teamName: t.Optional(
      t.String({
        example: 'team01',
        description: 'Enter the team name. This parameter is required if `teamId` is not provided.',
      }),
    ),
    teamId: t.Optional(
      t.String({
        example: 'd8eiFT9fIwfs',
        description: 'Enter the team ID. This parameter is required if `teamName` is not provided.',
      }),
    ),
    roomId: t.Optional(
      t.String({
        example: '8dugqGhuRvCBLdZft',
        description: 'The room ID to be removed from the team.',
      }),
    ),
  }),
  postApiV1TeamsRemoveRoomResponse200: t.Object({
    room: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        customFields: t.Optional(t.Object({})),
        description: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        federated: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lm: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            t: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            groupable: t.Optional(t.Boolean()),
            blocks: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  blockId: t.Optional(t.String()),
                  callId: t.Optional(t.String()),
                  appId: t.Optional(t.String()),
                }),
              ),
            ),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            rid: t.Optional(t.String()),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1TeamsRemoveRoomResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1TeamsUpdateRoomHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1TeamsUpdateRoomBody: t.Object({
    roomId: t.String({ description: 'The room ID that you want to update.' }),
    isDefault: t.Boolean({ description: 'Sets the room as auto-join (true) or not (false).' }),
  }),
  postApiV1TeamsUpdateRoomResponse200: t.Object({
    room: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        customFields: t.Optional(t.Object({})),
        description: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        federated: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        lm: t.Optional(t.String()),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            t: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            groupable: t.Optional(t.Boolean()),
            blocks: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  blockId: t.Optional(t.String()),
                  callId: t.Optional(t.String()),
                  appId: t.Optional(t.String()),
                }),
              ),
            ),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            rid: t.Optional(t.String()),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
          }),
        ),
        teamId: t.Optional(t.String()),
        teamDefault: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1TeamsUpdateRoomResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1TeamsListRoomsQuery: t.Object({
    teamId: t.Optional(t.String()),
    teamName: t.Optional(t.String()),
    type: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1TeamsListRoomsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1TeamsListRoomsResponse200: t.Object({
    rooms: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          customFields: t.Optional(t.Object({})),
          description: t.Optional(t.String()),
          broadcast: t.Optional(t.Boolean()),
          encrypted: t.Optional(t.Boolean()),
          federated: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          ts: t.Optional(t.String()),
          ro: t.Optional(t.Boolean()),
          default: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          lm: t.Optional(t.String()),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              t: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              groupable: t.Optional(t.Boolean()),
              blocks: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    blockId: t.Optional(t.String()),
                    callId: t.Optional(t.String()),
                    appId: t.Optional(t.String()),
                  }),
                ),
              ),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              rid: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(t.Array(t.Object({}))),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          teamId: t.Optional(t.String()),
          teamDefault: t.Optional(t.Boolean()),
        }),
      ),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1TeamsListRoomsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1TeamsListRoomsOfUserQuery: t.Object({
    teamName: t.Optional(t.String()),
    teamId: t.Optional(t.String()),
    userId: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1TeamsListRoomsOfUserHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1TeamsListRoomsOfUserResponse200: t.Object({
    rooms: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          customFields: t.Optional(t.Object({})),
          description: t.Optional(t.String()),
          broadcast: t.Optional(t.Boolean()),
          encrypted: t.Optional(t.Boolean()),
          federated: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          ts: t.Optional(t.String()),
          ro: t.Optional(t.Boolean()),
          default: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          lm: t.Optional(t.String()),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              t: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              groupable: t.Optional(t.Boolean()),
              blocks: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    blockId: t.Optional(t.String()),
                    callId: t.Optional(t.String()),
                    appId: t.Optional(t.String()),
                  }),
                ),
              ),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              rid: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(t.Array(t.Object({}))),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          teamId: t.Optional(t.String()),
          teamDefault: t.Optional(t.Boolean()),
          isLastOwner: t.Optional(t.Boolean()),
        }),
      ),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1TeamsListRoomsOfUserResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1TeamsListChildrenQuery: t.Object({
    teamName: t.Optional(t.String()),
    teamId: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    filter: t.Optional(t.String()),
    type: t.Optional(t.String()),
    roomId: t.Optional(t.String({ example: '66c82d78237405fc05fc1eef' })),
  }),
  getApiV1TeamsListChildrenHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1TeamsListChildrenResponse200: t.Object({
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    data: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          topic: t.Optional(t.String()),
          broadcast: t.Optional(t.Boolean()),
          encrypted: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          ts: t.Optional(t.String()),
          ro: t.Optional(t.Boolean()),
          default: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          teamId: t.Optional(t.String()),
          teamMain: t.Optional(t.Boolean()),
          lastMessage: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              rid: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(t.Array(t.Object({}))),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
              md: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    value: t.Optional(
                      t.Array(
                        t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: t.Optional(t.String()),
          customFields: t.Optional(t.Object({})),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1TeamsListChildrenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1TeamsListChildrenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsOnlineQuery: t.Object({ _id: t.String({ example: '5HmCfpoB7jp2uibTC' }) }),
  getApiV1GroupsOnlineHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1GroupsOnlineResponse200: t.Object({
    online: t.Optional(
      t.Array(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsOnlineResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsOnlineResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsOnlineResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsGetIntegrationsQuery: t.Object({
    roomId: t.String({ example: '6731de043b74d3c57d334d0c' }),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1GroupsGetIntegrationsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1GroupsGetIntegrationsResponse200: t.Object({
    integrations: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          enabled: t.Optional(t.Boolean()),
          username: t.Optional(t.String()),
          alias: t.Optional(t.String()),
          avatar: t.Optional(t.String()),
          name: t.Optional(t.String()),
          triggerWords: t.Optional(t.Array(t.String())),
          urls: t.Optional(t.Array(t.String())),
          token: t.Optional(t.String()),
          script: t.Optional(t.String()),
          scriptEnabled: t.Optional(t.Boolean()),
          impersonateUser: t.Optional(t.Boolean()),
          scriptCompiled: t.Optional(t.String()),
          scriptError: t.Optional(t.String()),
          type: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          channel: t.Optional(t.Array(t.String())),
          _createdAt: t.Optional(t.String()),
          _createdBy: t.Optional(
            t.Object({ username: t.Optional(t.String()), _id: t.Optional(t.String()) }),
          ),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsGetIntegrationsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsGetIntegrationsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsGetIntegrationsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsAddAllHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsAddAllBody: t.Object({
    roomId: t.String({
      description:
        "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    activeUsersOnly: t.Optional(t.Boolean({ description: 'Add only active users to the room.' })),
  }),
  postApiV1GroupsAddAllResponse200: t.Object({
    channel: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsAddAllResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsAddAllResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsAddLeaderHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsAddLeaderBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description: "The groups's (private channel) ID.",
    }),
    userId: t.String({ example: 'oCHkav5Zf6vmpu2W2', description: "The user's ID." }),
  }),
  postApiV1GroupsAddLeaderResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsAddLeaderResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsAddLeaderResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsAddModeratorHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsAddModeratorBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description: "The groups's (private channel) ID.",
    }),
    userId: t.String({ example: 'nSYqWzZ4GsKTX4dyK', description: "The user's ID." }),
  }),
  postApiV1GroupsAddModeratorResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsAddModeratorResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsAddModeratorResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsAddOwnerHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsAddOwnerBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description: "Enter the group's (private channel) ID.",
    }),
    userId: t.String({ example: 'nSYqWzZ4GsKTX4dyK', description: "Enter the user's ID." }),
  }),
  postApiV1GroupsAddOwnerResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsAddOwnerResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsAddOwnerResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsArchiveHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsArchiveBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description:
        "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
  }),
  postApiV1GroupsArchiveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsArchiveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsArchiveResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsCloseHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsCloseBody: t.Object({
    roomId: t.Optional(
      t.String({
        example: 'ByehQjC44FwMeiLbX',
        description:
          "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      }),
    ),
  }),
  postApiV1GroupsCloseResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsCloseResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsCloseResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsCountersQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
    userId: t.Optional(t.String()),
  }),
  getApiV1GroupsCountersHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1GroupsCountersResponse200: t.Object({
    joined: t.Optional(t.Boolean()),
    members: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unreads: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unreadsFrom: t.Optional(t.String()),
    msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    latest: t.Optional(t.String()),
    userMentions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsCountersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsCountersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsCreateHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsCreateBody: t.Object({
    name: t.String({ example: 'groupname', description: 'The name of the new private group.' }),
    readOnly: t.Optional(
      t.Boolean({
        example: false,
        description: 'Set if the private channel is read-only or not. The default value is false.',
      }),
    ),
    members: t.Optional(
      t.Array(t.String({ example: 'rocket.cat' }), {
        description: 'The users to add to the private channel when it is created.',
      }),
    ),
    excludeSelf: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
      }),
    ),
    customFields: t.Optional(
      t.Object(
        {},
        {
          description:
            'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
        },
      ),
    ),
    abacAttributes: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        example: { clearance: ['secret'] },
        description:
          'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
      }),
    ),
    extraData: t.Optional(
      t.Object(
        {
          broadcast: t.Optional(
            t.Boolean({
              description: 'Whether the group should be a broadcast group. False by default.',
            }),
          ),
          encrypted: t.Optional(
            t.Boolean({
              description:
                'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
            }),
          ),
          teamId: t.Optional(
            t.String({
              description:
                'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
            }),
          ),
          xmppFederated: t.Optional(
            t.Boolean({
              example: true,
              description:
                "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
            }),
          ),
        },
        {
          description:
            'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
        },
      ),
    ),
  }),
  postApiV1GroupsCreateResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        abacAttributes: t.Optional(
          t.Array(
            t.Object({ key: t.Optional(t.String()), values: t.Optional(t.Array(t.String())) }),
            {
              description:
                "The room's ABAC attributes. Returned when the private channel was created with `abacAttributes`.",
            },
          ),
        ),
        xmppFederation: t.Optional(XmppFederationSchema),
      }),
    ),
    skippedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          "Usernames of the requested members who were not added because they do not meet the room's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({}, { description: 'Present only when a specific attribute or cause is at fault.' }),
    ),
  }),
  postApiV1GroupsCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsDeleteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsDeleteBody: t.Object({
    roomId: t.Optional(
      t.String({
        example: 'ByehQjC44FwMeiLbX',
        description:
          "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      }),
    ),
    roomName: t.Optional(
      t.String({
        example: 'private-abc',
        description: 'Enter the room name. This parameter is required if no `roomId` is provided.',
      }),
    ),
  }),
  postApiV1GroupsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsDeleteResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsHistoryQuery: t.Object({
    roomId: t.String(),
    latest: t.Optional(t.String()),
    oldest: t.Optional(t.String()),
    inclusive: t.Optional(t.Boolean()),
    unreads: t.Optional(t.Boolean()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1GroupsHistoryHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1GroupsHistoryResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          u: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          _updatedAt: t.Optional(t.String()),
          t: t.Optional(t.String()),
          groupable: t.Optional(t.Boolean()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsHistoryResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsHistoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsInfoQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
  }),
  getApiV1GroupsInfoHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1GroupsInfoResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        customFields: t.Optional(t.Object({})),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        default: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsInviteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsInviteBody: t.Object({
    roomId: t.Optional(
      t.String({
        example: 'ByehQjC44FwMeiLbX',
        description:
          "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      }),
    ),
    roomName: t.Optional(
      t.String({
        example: 'private-abc',
        description: 'The group name. This parameter is required if no `roomId` is provided.',
      }),
    ),
    userId: t.Optional(
      t.String({
        example: 'nSYqWzZ4GsKTX4dyK',
        description:
          'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
      }),
    ),
    username: t.Optional(
      t.String({
        example: 'john.doe',
        description:
          'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
      }),
    ),
    userIds: t.Optional(
      t.Array(t.String(), {
        example: ['nSYqWzZ4GsKTX4dyK', 'SYqWzZ4Gsasdfgh'],
        description:
          'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
      }),
    ),
    usernames: t.Optional(
      t.Array(t.String(), {
        example: ['john.doe', 'jane.doe'],
        description:
          'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
      }),
    ),
  }),
  postApiV1GroupsInviteResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        t: t.Optional(t.String()),
        name: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        _updatedAt: t.Optional(t.String()),
        lm: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsInviteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1GroupsInviteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsInviteResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsKickHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsKickBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description: 'Enter the private room ID from which you want to remove the user.',
    }),
    userId: t.String({
      example: 'nSYqWzZ4GsKTX4dyK',
      description: 'Enter the user ID that you want to remove.',
    }),
  }),
  postApiV1GroupsKickResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsKickResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsKickResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postGroupsLeaveHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postGroupsLeaveBody: t.Object({
    roomId: t.Optional(
      t.String({
        example: 'ByehQjC44FwMeiLbX',
        description: 'The group ID that you want to leave.',
      }),
    ),
  }),
  postGroupsLeaveResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postGroupsLeaveResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postGroupsLeaveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsListAllQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1GroupsListAllHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1GroupsListAllResponse200: t.Object({
    groups: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          customFields: t.Optional(t.Object({ companyId: t.Optional(t.String()) })),
          ts: t.Optional(t.String()),
          ro: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsListAllResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsListQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
  }),
  getApiV1GroupsListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1GroupsListResponse200: t.Object({
    groups: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          u: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          ts: t.Optional(t.String()),
          ro: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsMembersQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
    sort: t.Optional(t.Unknown()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.String()),
  }),
  getApiV1GroupsMembersHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1GroupsMembersResponse200: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          status: t.Optional(t.String()),
          name: t.Optional(t.String()),
          utcOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          username: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsMembersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsMembersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsMessagesQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
    sort: t.Optional(t.Unknown()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mentionIds: t.Optional(t.String()),
    starredIds: t.Optional(t.String()),
    pinned: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsMessagesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1GroupsMessagesResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          _updatedAt: t.Optional(t.String()),
          reactions: t.Optional(
            t.Object({
              ':frowning2:': t.Optional(t.Object({ usernames: t.Optional(t.Array(t.String())) })),
            }),
          ),
          mentions: t.Optional(t.Array(t.Object({}))),
          channels: t.Optional(t.Array(t.Object({}))),
          starred: t.Optional(t.Object({ _id: t.Optional(t.String()) })),
          t: t.Optional(t.String()),
          groupable: t.Optional(t.Boolean()),
          attachments: t.Optional(t.Array(AttachmentSchema)),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsModeratorsQuery: t.Object({
    roomId: t.Optional(t.String()),
    roomName: t.Optional(t.String()),
  }),
  getApiV1GroupsModeratorsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1GroupsModeratorsResponse200: t.Object({
    moderators: t.Optional(t.Array(t.Object({}))),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsModeratorsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsModeratorsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsOpenHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsOpenBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description:
        'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
    }),
  }),
  postApiV1GroupsOpenResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsOpenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsOpenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsRemoveLeaderHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsRemoveLeaderBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description:
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    userId: t.String({ example: 'oCHkav5Zf6vmpu2W2', description: 'The user ID.' }),
  }),
  postApiV1GroupsRemoveLeaderResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsRemoveLeaderResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsRemoveLeaderResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsRemoveModeratorHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsRemoveModeratorBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description:
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    userId: t.String({
      example: 'oCHkav5Zf6vmpu2W2',
      description:
        'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
    }),
  }),
  postApiV1GroupsRemoveModeratorResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsRemoveModeratorResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsRemoveModeratorResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsRemoveOwnerHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsRemoveOwnerBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description:
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    userId: t.String({
      example: 'oCHkav5Zf6vmpu2W2',
      description: 'The ID of the user to be removed as owner ',
    }),
  }),
  postApiV1GroupsRemoveOwnerResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsRemoveOwnerResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsRemoveOwnerResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsRenameHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsRenameBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description:
        "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    name: t.String({
      example: 'newname',
      description:
        'The new name of the private group. It can not be the same as another or the existing name.',
    }),
  }),
  postApiV1GroupsRenameResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsRenameResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsRenameResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetAnnouncementHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsSetAnnouncementBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description:
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    announcement: t.String({
      example: 'Test announcement',
      description: 'The announcement to set for the private group.',
    }),
  }),
  postApiV1GroupsSetAnnouncementResponse200: t.Object({
    announcement: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsSetAnnouncementResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetCustomFieldsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsSetCustomFieldsBody: t.Object({
    roomId: t.String({
      example: 'euzoT67Gx6nXcn66M',
      description:
        "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    customFields: t.Object({}, { description: 'The custom fields to set for the private group.' }),
  }),
  postApiV1GroupsSetCustomFieldsResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sidepanel: t.Optional(t.Object({ items: t.Optional(t.Array(t.String())) })),
        teamId: t.Optional(t.String()),
        teamMain: t.Optional(t.Boolean()),
        rolePrioritiesCreated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        lastMessage: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            rid: t.Optional(t.String()),
            msg: t.Optional(t.String()),
            ts: t.Optional(t.String()),
            u: t.Optional(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
            ),
            _updatedAt: t.Optional(t.String()),
            urls: t.Optional(t.Array(t.Object({}))),
            mentions: t.Optional(t.Array(t.Object({}))),
            channels: t.Optional(t.Array(t.Object({}))),
            md: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(t.String()),
                  value: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        lm: t.Optional(t.String()),
        encrypted: t.Optional(t.Boolean()),
        e2eKeyId: t.Optional(t.String()),
        retention: t.Optional(
          t.Object({ enabled: t.Optional(t.Boolean()), overrideGlobal: t.Optional(t.Boolean()) }),
        ),
        announcement: t.Optional(t.String()),
        announcementDetails: t.Optional(t.String()),
        customFields: t.Optional(t.Object({ company: t.Optional(t.String()) })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsSetCustomFieldsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetCustomFieldsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetDescriptionHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsSetDescriptionBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description:
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    description: t.String({
      example: 'Test description',
      description: 'Enter a description for the private channel.',
    }),
  }),
  postApiV1GroupsSetDescriptionResponse200: t.Object({
    description: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsSetDescriptionResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetDescriptionResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetPurposeHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsSetPurposeBody: t.Object({
    roomId: t.String({ description: 'The private group ID.' }),
    purpose: t.String({ description: 'The group purpose' }),
  }),
  postApiV1GroupsSetPurposeResponse200: t.Object({
    purpose: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsSetPurposeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetReadOnlyHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsSetReadOnlyBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMei5LbX',
      description:
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    readOnly: t.Boolean({
      example: true,
      description: 'Boolean to represent the group read-only status',
    }),
  }),
  postApiV1GroupsSetReadOnlyResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        joinCodeRequired: t.Optional(t.Boolean()),
        muted: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsSetReadOnlyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetReadOnlyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetTopicHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsSetTopicBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description:
        "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    topic: t.String({ example: 'QA discussions', description: "Enter the group's topic." }),
  }),
  postApiV1GroupsSetTopicResponse200: t.Object({
    topic: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsSetTopicResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetTopicResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetTypeHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1GroupsSetTypeBody: t.Object({
    roomId: t.String({
      description:
        "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
    }),
    type: t.String({ description: 'Enter the group type.' }),
  }),
  postApiV1GroupsSetTypeResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        sysMes: t.Optional(t.Boolean()),
        _updatedAt: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
        joinCodeRequired: t.Optional(t.Boolean()),
        muted: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsSetTypeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({ method: t.Optional(t.String()), action: t.Optional(t.String()) }),
    ),
  }),
  postApiV1GroupsSetTypeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsUnarchiveHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsUnarchiveBody: t.Object({
    roomId: t.String({
      example: 'ByehQjC44FwMeiLbX',
      description: 'The room ID that you want to unarchive.',
    }),
  }),
  postApiV1GroupsUnarchiveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1GroupsUnarchiveResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsUnarchiveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsFilesQuery: t.Object({
    roomName: t.Optional(t.String()),
    roomId: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    typeGroup: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  getApiV1GroupsFilesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1GroupsFilesResponse200: t.Object({
    files: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          description: t.Optional(t.String()),
          store: t.Optional(t.String()),
          complete: t.Optional(t.Boolean()),
          uploading: t.Optional(t.Boolean()),
          extension: t.Optional(t.String()),
          progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          user: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          _updatedAt: t.Optional(t.String()),
          instanceId: t.Optional(t.String()),
          etag: t.Optional(t.String()),
          path: t.Optional(t.String()),
          token: t.Optional(t.String()),
          uploadedAt: t.Optional(t.String()),
          url: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsFilesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsFilesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsSetEncryptedHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsSetEncryptedBody: t.Object({
    encrypted: t.Boolean({ description: 'Whether or not to encrypt the room.' }),
    roomId: t.String({
      description:
        'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
    }),
  }),
  postApiV1GroupsSetEncryptedResponse200: t.Object({
    group: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        fname: t.Optional(t.String()),
        description: t.Optional(t.String()),
        broadcast: t.Optional(t.Boolean()),
        encrypted: t.Optional(t.Boolean()),
        teamMain: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        t: t.Optional(t.String()),
        msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        u: t.Optional(t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) })),
        ts: t.Optional(t.String()),
        ro: t.Optional(t.Boolean()),
        teamId: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsSetEncryptedResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1GroupsSetEncryptedResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsConvertToTeamHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1GroupsConvertToTeamBody: t.Object({
    roomId: t.String({
      example: 'JZ8Y2dLfYhsg323Rf',
      description: 'Enter the private channel that you want to convert to a private team.',
    }),
  }),
  postApiV1GroupsConvertToTeamResponse200: t.Object({
    team: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        createdAt: t.Optional(t.String()),
        createdBy: t.Optional(
          t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
        ),
        _updatedAt: t.Optional(t.String()),
        roomId: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1GroupsConvertToTeamResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GroupsConvertToTeamResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GroupsRolesQuery: t.Object({ roomId: t.String({ example: '67ade8ef57422a89b02e2ce3' }) }),
  getApiV1GroupsRolesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1GroupsRolesResponse200: t.Object({
    roles: t.Optional(
      t.Array(
        t.Object({
          rid: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          roles: t.Optional(t.Array(t.String())),
          _id: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GroupsRolesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GroupsRolesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1DirectoryQuery: t.Object({
    text: t.Optional(t.String()),
    type: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1DirectoryHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1DirectoryResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          createdAt: t.Optional(t.String()),
          emails: t.Optional(
            t.Array(
              t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) }),
            ),
          ),
          name: t.Optional(t.String()),
          username: t.Optional(t.String()),
          avatarETag: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1DirectoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsOpenHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1RoomsOpenBody: t.Object({
    roomId: t.String({ description: 'The ID of the room to open.' }),
  }),
  postApiV1RoomsOpenResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RoomsOpenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsOpenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsHideHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1RoomsHideBody: t.Object({ roomId: t.Optional(t.String()) }),
  postApiV1RoomsHideResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1RoomsHideResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsHideResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsHideResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1FindOrCreateInviteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1FindOrCreateInviteBody: t.Object({
    rid: t.String({ description: 'The room ID that the invite is being created for.' }),
    days: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of days that the invite will be valid for. Send `0` for unlimited.',
    }),
    maxUses: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of times that the invite can be used. Send `0` for unlimited.',
    }),
  }),
  postApiV1FindOrCreateInviteResponse200: t.Array(
    t.Object({
      _id: t.Optional(t.String()),
      days: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      maxUses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      rid: t.Optional(t.String()),
      userId: t.Optional(t.String()),
      createdAt: t.Optional(t.String()),
      expires: t.Optional(t.Union([t.String(), t.Null()])),
      uses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      _updatedAt: t.Optional(t.String()),
    }),
  ),
  postApiV1FindOrCreateInviteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsRolesQuery: t.Object({ rid: t.String({ example: '658282732dd9f928ad989e98' }) }),
  getApiV1RoomsRolesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1RoomsRolesResponse200: t.Object({
    roles: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
          roles: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsRolesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsRolesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsIsMemberQuery: t.Object({ roomId: t.String(), userId: t.String() }),
  getApiV1RoomsIsMemberHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1RoomsIsMemberResponse200: t.Object({
    isMember: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsIsMemberResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsIsMemberResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    selector: t.String({ example: '{"name":"api"}' }),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationResponse200: t.Object({
    items: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          fname: t.Optional(t.String()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
        }),
      ),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1RoomsMediaParams: t.Object({ rid: t.String({ example: '674eca3e43725ce31dd9a2e8' }) }),
  postApiV1RoomsMediaHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1RoomsMediaBody: t.Form({
    file: t.File({ description: 'The file to upload.' }),
    content: t.Optional(
      t.String({
        description: 'A JSON-encoded object containing additional metadata for the uploaded file.',
      }),
    ),
  }),
  postApiV1RoomsMediaResponse200: t.Object({
    file: t.Optional(t.Object({ _id: t.Optional(t.String()), url: t.Optional(t.String()) })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1RoomsMediaConfirmRidFileIdParams: t.Object({
    rid: t.String({ example: '66cd971f6fcbb8e8b3cf8e69' }),
    fileId: t.String({ example: '69424442ddfe6ceaf280f93f' }),
  }),
  postApiV1RoomsMediaConfirmRidFileIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1RoomsMediaConfirmRidFileIdBody: t.Object({
    description: t.Optional(
      t.String({ example: 'file description', description: 'Enter a file description.' }),
    ),
    fileName: t.Optional(
      t.String({
        example: 'renamed-file.jpg',
        description: 'Overrides the file name stored during upload.',
      }),
    ),
    fileContent: t.Optional(
      t.Object({}, { description: 'Overrides the file content stored during upload.' }),
    ),
    emoji: t.Optional(
      t.String({
        example: ':one:',
        description:
          'The emoji you enter will be displayed as the avatar when the message is sent.',
      }),
    ),
    groupable: t.Optional(
      t.Boolean({ description: 'Whether or not multiple messages can be grouped.' }),
    ),
    msg: t.Optional(
      t.String({
        example: 'hello world',
        description: 'Enter a message to be sent with the file.',
      }),
    ),
    tmid: t.Optional(
      t.String({
        example: 'ZSnsznbWKqppnRny5',
        description: 'If you want to send the file to a thread, enter the thread ID here.',
      }),
    ),
    avatar: t.Optional(
      t.String({
        example: 'https://picsum.photos/200',
        description:
          'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
      }),
    ),
    alias: t.Optional(
      t.String({
        example: 'test user',
        description:
          'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
      }),
    ),
    customFields: t.Optional(
      t.String({
        example: '{\\"priority\\": \\"low\\"}',
        description:
          "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
      }),
    ),
  }),
  postApiV1RoomsMediaConfirmRidFileIdResponse200: t.Object({
    message: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        rid: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        msg: t.Optional(t.String()),
        file: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            name: t.Optional(t.String()),
            type: t.Optional(t.String()),
            size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            format: t.Optional(t.String()),
          }),
        ),
        files: t.Optional(
          t.Array(
            t.Object({
              _id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              type: t.Optional(t.String()),
              size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              format: t.Optional(t.String()),
            }),
          ),
        ),
        attachments: t.Optional(
          t.Array(
            t.Object({
              title: t.Optional(t.String()),
              title_link: t.Optional(t.String()),
              title_link_download: t.Optional(t.Boolean()),
              image_dimensions: t.Optional(
                t.Object({
                  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
              image_preview: t.Optional(t.String()),
              image_url: t.Optional(t.String()),
              image_type: t.Optional(t.String()),
              image_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              type: t.Optional(t.String()),
            }),
          ),
        ),
        u: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        _updatedAt: t.Optional(t.String()),
        urls: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1RoomsMediaConfirmRidFileIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1RoomsMediaConfirmRidFileIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1UploadsDeleteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1UploadsDeleteBody: t.Object({
    fileId: t.String({
      example: '699e6b8a8eddae7c5eaed9c3',
      description:
        "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
    }),
  }),
  postApiV1UploadsDeleteResponse200: t.Object({
    deletedFiles: t.Optional(t.Array(t.String())),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1UploadsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    errorType: t.Optional(t.String()),
    error: t.Optional(t.String()),
  }),
  postApiV1UploadsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ListInvitesResponse200: t.Array(
    t.Object({
      _id: t.Optional(t.String()),
      days: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      maxUses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      rid: t.Optional(t.String()),
      userId: t.Optional(t.String()),
      createdAt: t.Optional(t.String()),
      expires: t.Optional(t.Union([t.String(), t.Null()])),
      uses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      _updatedAt: t.Optional(t.String()),
    }),
  ),
  getApiV1ListInvitesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteApiV1RemoveInviteIdParams: t.Object({ _id: t.String() }),
  deleteApiV1RemoveInviteIdHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteApiV1RemoveInviteIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteApiV1RemoveInviteIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  deleteApiV1RemoveInviteIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postUseInviteTokenHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postUseInviteTokenBody: t.Object({
    token: t.String({ description: 'The invite token to use.' }),
  }),
  postUseInviteTokenResponse200: t.Object({
    room: t.Optional(
      t.Object(
        {
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          topic: t.Optional(t.String()),
        },
        { description: 'The room information.' },
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postUseInviteTokenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postUseInviteTokenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacRoomsRidAttributesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postAbacRoomsRidAttributesBody: t.Object({
    attributes: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        example: { department: ['navControl'] },
        description:
          'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
      }),
    ),
  }),
  postAbacRoomsRidAttributesResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postAbacRoomsRidAttributesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(
      t.String({
        description: 'Returned for ABAC error contract keys. Holds the same key as `error`.',
      }),
    ),
    details: t.Optional(
      t.Object(
        {},
        {
          description:
            'Returned for some ABAC error contract keys. Lists the refused values (`attributes`) or required keys (`keys`).',
        },
      ),
    ),
  }),
  postAbacRoomsRidAttributesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacRoomsRidAttributesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteAbacRoomsRidAttributesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteAbacRoomsRidAttributesResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteAbacRoomsRidAttributesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteAbacRoomsRidAttributesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteAbacRoomsRidAttributesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putAbacRoomsRidAttributesKeyHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  putAbacRoomsRidAttributesKeyBody: t.Object({ values: t.Optional(t.Array(t.String())) }),
  putAbacRoomsRidAttributesKeyResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  putAbacRoomsRidAttributesKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(
      t.String({
        description: 'Returned for ABAC error contract keys. Holds the same key as `error`.',
      }),
    ),
  }),
  putAbacRoomsRidAttributesKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putAbacRoomsRidAttributesKeyResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacRoomsRidAttributesKeyHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postAbacRoomsRidAttributesKeyBody: t.Object({ values: t.Optional(t.Array(t.String())) }),
  postAbacRoomsRidAttributesKeyResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postAbacRoomsRidAttributesKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(
      t.String({
        description: 'Returned for ABAC error contract keys. Holds the same key as `error`.',
      }),
    ),
  }),
  postAbacRoomsRidAttributesKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacRoomsRidAttributesKeyResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteAbacRoomsRidAttributesKeyHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  deleteAbacRoomsRidAttributesKeyResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteAbacRoomsRidAttributesKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteAbacRoomsRidAttributesKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteAbacRoomsRidAttributesKeyResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAttributesQuery: t.Object({
    offset: t.Optional(t.Number()),
    count: t.Optional(t.Number()),
    key: t.Optional(t.String()),
    values: t.Optional(t.String()),
  }),
  getAbacAttributesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getAbacAttributesResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    attributes: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          key: t.Optional(t.String()),
          values: t.Optional(t.Array(t.String())),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAbacAttributesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAttributesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAttributesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacAttributesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postAbacAttributesBody: t.Object({
    key: t.Optional(t.String()),
    values: t.Optional(t.Array(t.String())),
  }),
  postAbacAttributesResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postAbacAttributesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacAttributesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacAttributesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacUsersSyncHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postAbacUsersSyncBody: t.Object({
    usernames: t.Optional(t.Array(t.String())),
    ids: t.Optional(t.Array(t.String())),
    emails: t.Optional(t.Array(t.String())),
    ldapIds: t.Optional(t.Array(t.String())),
  }),
  postAbacUsersSyncResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postAbacUsersSyncResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacUsersSyncResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postAbacUsersSyncResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAttributesIdHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getAbacAttributesIdResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    key: t.Optional(t.String()),
    values: t.Optional(t.Array(t.String())),
  }),
  getAbacAttributesIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAttributesIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAttributesIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putAbacAttributesIdHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  putAbacAttributesIdBody: t.Object({
    key: t.String({ example: 'my_department' }),
    values: t.Array(t.String(), { example: ['eng', 'sales'] }),
  }),
  putAbacAttributesIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  putAbacAttributesIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putAbacAttributesIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  putAbacAttributesIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteAbacAttributesIdHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  deleteAbacAttributesIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  deleteAbacAttributesIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteAbacAttributesIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  deleteAbacAttributesIdResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAttributesKeyIsInUseHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getAbacAttributesKeyIsInUseResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    inUse: t.Optional(t.Boolean()),
  }),
  getAbacAttributesKeyIsInUseResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAttributesKeyIsInUseResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AbacAttributesListKeysHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1AbacAttributesListKeysResponse200: t.Object({
    data: t.Optional(
      t.Array(t.Object({ key: t.Optional(t.String()), label: t.Optional(t.String()) })),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1AbacAttributesListKeysResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AbacAttributesListKeysResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AbacAttributesListAssignableQuery: t.Object({ rid: t.Optional(t.String()) }),
  getApiV1AbacAttributesListAssignableHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1AbacAttributesListAssignableResponse200: t.Object({
    attributes: t.Optional(
      t.Array(t.Object({ key: t.Optional(t.String()), values: t.Optional(t.Array(t.String())) })),
    ),
    requiredKeys: t.Optional(t.Array(t.String())),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1AbacAttributesListAssignableResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({}, { description: 'Present only when a specific attribute or cause is at fault.' }),
    ),
  }),
  getApiV1AbacAttributesListAssignableResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AbacAttributesListAssignableResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacRoomsQuery: t.Object({
    offset: t.Optional(t.Number()),
    count: t.Optional(t.Number()),
    filter: t.Optional(t.String()),
    filterType: t.Optional(t.String()),
  }),
  getAbacRoomsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getAbacRoomsResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    rooms: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          t: t.Optional(t.String()),
          abacAttributes: t.Optional(
            t.Array(
              t.Object({ key: t.Optional(t.String()), values: t.Optional(t.Array(t.String())) }),
            ),
          ),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAbacRoomsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacRoomsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacRoomsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AbacRoomsEvaluateMembershipHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1AbacRoomsEvaluateMembershipBody: t.Object({
    members: t.Optional(
      t.Array(t.String(), {
        example: ['jane.doe', 'john.roe'],
        description:
          'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
      }),
    ),
    excludeSelf: t.Optional(
      t.Boolean({
        example: false,
        description:
          'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
        default: false,
      }),
    ),
    rid: t.Optional(
      t.String({
        example: '64f0a1c2b3d4e5f6a7b8c9d0',
        description:
          'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
      }),
    ),
    attributes: t.Record(t.String(), t.Array(t.String()), {
      example: { clearance: ['secret'] },
      description:
        'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
    }),
    filter: t.Optional(
      t.String({
        example: 'jane',
        description:
          'Existing room form only. Text to search members by. Matches the username or the name.',
      }),
    ),
    group: t.Optional(
      t.UnionEnum(['loses', 'retains'], {
        example: 'loses',
        description:
          'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
        default: undefined,
      }),
    ),
    after: t.Optional(
      t.Object(
        { _id: t.Optional(t.String()), username: t.Optional(t.String()) },
        {
          example: { _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' },
          description:
            'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
        },
      ),
    ),
  }),
  postApiV1AbacRoomsEvaluateMembershipResponse200: t.Object({
    compliant: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          name: t.Optional(t.String()),
        }),
        { description: 'New room form. Users who would be added.' },
      ),
    ),
    nonCompliant: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          name: t.Optional(t.String()),
        }),
        { description: 'New room form. Users who would be skipped.' },
      ),
    ),
    inconclusive: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          name: t.Optional(t.String()),
        }),
        { description: 'New room form. Users whose access could not be decided.' },
      ),
    ),
    creator: t.Optional(
      t.UnionEnum(['compliant', 'nonCompliant', 'inconclusive'], {
        description: "New room form. The caller's verdict.",
        default: undefined,
      }),
    ),
    members: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          name: t.Optional(t.String()),
          verdict: t.Optional(
            t.UnionEnum(['compliant', 'nonCompliant', 'inconclusive'], { default: undefined }),
          ),
          roles: t.Optional(
            t.Array(t.String(), {
              description:
                "The member's room roles, for example `owner`. Omitted for members without a room role.",
            }),
          ),
        }),
        { description: 'Existing room form. The evaluated members on this page.' },
      ),
    ),
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Existing room form. Number of members returned on this page.',
      }),
    ),
    checked: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Existing room form. Number of members checked to build this page.',
      }),
    ),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Existing room form. Total number of room members, when known.',
      }),
    ),
    next: t.Optional(
      t.Object(
        { _id: t.Optional(t.String()), username: t.Optional(t.String()) },
        {
          description:
            'Existing room form. Cursor to pass as `after` for the next page. Absent on the last page.',
        },
      ),
    ),
    editor: t.Optional(
      t.UnionEnum(['compliant', 'nonCompliant', 'inconclusive'], {
        description:
          "Existing room form, first page only. The caller's verdict when the caller is a room member.",
        default: undefined,
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1AbacRoomsEvaluateMembershipResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({}, { description: 'Present only when a specific attribute or cause is at fault.' }),
    ),
  }),
  postApiV1AbacRoomsEvaluateMembershipResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AbacRoomsEvaluateMembershipResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAuditQuery: t.Object({
    start: t.Optional(t.String()),
    end: t.Optional(t.String()),
    actor: t.Optional(t.String()),
    offset: t.Optional(t.Number()),
    count: t.Optional(t.Number()),
    sort: t.Optional(t.String()),
  }),
  getAbacAuditHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getAbacAuditResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    events: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          t: t.Optional(
            t.String({
              description:
                'The event type, for example `abac.membership.evaluated`, `abac.attribute.changed`, `abac.object.attribute.changed` or `abac.action.performed`.',
            }),
          ),
          actor: t.Optional(
            t.Object({
              type: t.Optional(t.String()),
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              ip: t.Optional(t.String()),
              useragent: t.Optional(t.String()),
            }),
          ),
          data: t.Optional(
            t.Array(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.Unknown()) }), {
              description:
                'Event details as a list of key and value pairs. The keys depend on the event type.',
            }),
          ),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAbacAuditResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAuditResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacAuditResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacPdpHealthHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getAbacPdpHealthResponse200: t.Object({
    available: t.Optional(
      t.Literal(true, { description: 'Indicates whether the PDP is available.' }),
    ),
    message: t.Optional(t.String({ description: 'Health check message.' })),
    success: t.Optional(t.Boolean({ description: 'Indicates if the request was successful.' })),
  }),
  getAbacPdpHealthResponse400: t.Object({
    available: t.Optional(
      t.Literal(false, { description: 'Indicates whether the PDP is available.' }),
    ),
    message: t.Optional(
      t.String({ description: 'Error message describing why the PDP is unavailable.' }),
    ),
    success: t.Optional(t.Boolean({ description: 'Indicates if the request was successful.' })),
  }),
  getAbacPdpHealthResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getAbacPdpHealthResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SubscriptionsGetQuery: t.Object({
    updatedSince: t.Optional(t.String({ example: '2017-11-25T15:08:17.248Z' })),
  }),
  getApiV1SubscriptionsGetHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1SubscriptionsGetResponse200: t.Object({
    update: t.Optional(t.Array(SubscriptionSchema)),
    remove: t.Optional(t.Array(t.Object({}))),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SubscriptionsGetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SubscriptionsGetOneQuery: t.Object({
    roomId: t.String({ example: 'ByehQjC44FwMeiLbX' }),
  }),
  getApiV1SubscriptionsGetOneHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1SubscriptionsGetOneResponse200: t.Object({
    subscription: t.Optional(SubscriptionSchema),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SubscriptionsGetOneResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1SubscriptionsGetOneResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SubscriptionsReadHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1SubscriptionsReadBody: t.Union([
    t.Object({
      roomId: t.String({
        example: 'L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y',
        description: 'The room ID.',
      }),
      readThreads: t.Optional(t.Boolean()),
    }),
    t.Object({
      rid: t.String({ example: 'L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y', description: 'The room ID.' }),
      readThreads: t.Optional(t.Boolean()),
    }),
  ]),
  postApiV1SubscriptionsReadResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1SubscriptionsReadResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SubscriptionsReadResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SubscriptionsUnreadHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1SubscriptionsUnreadBody: t.Union([
    t.Object({ roomId: t.String({ description: 'The room ID.' }) }),
    t.Object({
      firstUnreadMessage: t.Object({
        _id: t.Optional(t.String({ description: 'The message ID.' })),
      }),
    }),
  ]),
  postApiV1SubscriptionsUnreadResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1SubscriptionsUnreadResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SubscriptionsUnreadResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
