import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  postApiV1ChatDeleteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChatDeleteBody: t.Object(
    {
      roomId: t.Optional(
        t.String({ description: 'The room ID. Required when deleting by `msgId`.' }),
      ),
      msgId: t.Optional(
        t.String({
          description: 'The ID of the message to delete. Required together with `roomId`.',
        }),
      ),
      fileId: t.Optional(
        t.String({
          description:
            'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
        }),
      ),
      asUser: t.Optional(
        t.Boolean({
          description:
            'Should the message be deleted as the user who sent it? It is `false` by default.',
        }),
      ),
    },
    { description: 'Provide either `roomId` and `msgId` together, or `fileId` on its own.' },
  ),
  postApiV1ChatDeleteResponse200: t.Object({
    _id: t.Optional(t.String()),
    ts: t.Optional(t.String()),
    message: t.Optional(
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
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChatDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatReactHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChatReactBody: t.Object({
    messageId: t.String({ description: 'The message ID to react to.' }),
    emoji: t.Optional(
      t.String({
        description:
          "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
      }),
    ),
    reaction: t.Optional(
      t.String({
        description:
          "The reaction to use. It's required if you aren't using the `emoji` parameter.",
      }),
    ),
    shouldReact: t.Optional(
      t.Boolean({ description: 'Boolean to specify if the reaction should be added or removed.' }),
    ),
  }),
  postApiV1ChatReactResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChatReactResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatReactResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatUpdateHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChatUpdateBody: t.Object({
    roomId: t.String({ description: 'The room ID where the message is.' }),
    msgId: t.String({ description: 'The message ID to update.' }),
    text: t.String({ description: 'Updated text for the message.' }),
    previewUrls: t.Optional(
      t.Array(t.String(), {
        description: 'An array to define which URL previews should be retrieved from each message.',
      }),
    ),
    customFields: t.Optional(
      t.Object(
        {},
        {
          example: { priority: 'high' },
          description:
            "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
        },
      ),
    ),
  }),
  postApiV1ChatUpdateResponse200: t.Object({
    message: t.Optional(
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
        urls: t.Optional(
          t.Array(
            t.Object({
              url: t.Optional(t.String()),
              meta: t.Optional(t.Object({})),
              ignoreParse: t.Optional(t.Boolean()),
            }),
          ),
        ),
        mentions: t.Optional(t.Array(t.Object({}))),
        channels: t.Optional(t.Array(t.Object({}))),
        md: t.Optional(
          t.Array(
            t.Object({
              type: t.Optional(t.String()),
              value: t.Optional(
                t.Array(t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) })),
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
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChatUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatReportMessageHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1ChatReportMessageBody: t.Object({
    messageId: t.String({ description: 'The message ID to report.' }),
    description: t.String({ description: 'The description of report.' }),
  }),
  postApiV1ChatReportMessageResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChatReportMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatReportMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatFollowMessageHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChatFollowMessageBody: t.Object({
    mid: t.String({ description: 'The `id` of the message to follow.' }),
  }),
  postApiV1ChatFollowMessageResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChatFollowMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatFollowMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatUnfollowMessageHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChatUnfollowMessageBody: t.Object({
    mid: t.String({ description: 'The message ID to unfollow.' }),
  }),
  postApiV1ChatUnfollowMessageResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChatUnfollowMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatUnfollowMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetMessageQuery: t.Object({ msgId: t.String() }),
  getApiV1ChatGetMessageHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ChatGetMessageResponse200: t.Object({
    message: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        rid: t.Optional(t.String()),
        msg: t.Optional(t.String()),
        alias: t.Optional(t.String()),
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
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatGetMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getChatGetThreadsListQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    rid: t.String(),
    type: t.Optional(t.String()),
    text: t.Optional(t.String()),
  }),
  getChatGetThreadsListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getChatGetThreadsListResponse200: t.Object({
    threads: t.Optional(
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
          reactions: t.Optional(
            t.Object({
              ':smile:': t.Optional(t.Object({ usernames: t.Optional(t.Array(t.String())) })),
            }),
          ),
          starred: t.Optional(t.Array(t.Object({}))),
          pinned: t.Optional(t.Boolean()),
          pinnedAt: t.Optional(t.String()),
          pinnedBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          replies: t.Optional(t.Array(t.String())),
          tcount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tlm: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getChatGetThreadsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetDeletedMessagesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    since: t.String(),
    roomId: t.String(),
  }),
  getApiV1ChatGetDeletedMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatGetDeletedMessagesResponse200: t.Object({
    messages: t.Optional(t.Array(t.Object({ _id: t.Optional(t.String()) }))),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatGetDeletedMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetDeletedMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetDiscussionsQuery: t.Object({
    roomId: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    text: t.Optional(t.String()),
  }),
  getApiV1ChatGetDiscussionsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatGetDiscussionsResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          t: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          msg: t.Optional(t.String()),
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
          dcount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          dlm: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatGetDiscussionsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetDiscussionsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetDiscussionsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetMentionedMessagesQuery: t.Object({
    roomId: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ChatGetMentionedMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatGetMentionedMessagesResponse200: t.Object({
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
                    t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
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
  getApiV1ChatGetMentionedMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetMentionedMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetMentionedMessagesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetMessageReadReceiptsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    messageId: t.String(),
  }),
  getApiV1ChatGetMessageReadReceiptsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatGetMessageReadReceiptsResponse200: t.Object({
    receipts: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          roomId: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          messageId: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          user: t.Optional(
            t.Object({
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
              _id: t.Optional(t.String()),
            }),
          ),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatGetMessageReadReceiptsResponse400: t.Object({
    error: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatGetMessageReadReceiptsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetPinnedMessagesQuery: t.Object({
    roomId: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ChatGetPinnedMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatGetPinnedMessagesResponse200: t.Object({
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
          pinned: t.Optional(t.Boolean()),
          pinnedAt: t.Optional(t.String()),
          pinnedBy: t.Optional(
            t.Object({ _id: t.Optional(t.String()), username: t.Optional(t.String()) }),
          ),
          reactions: t.Optional(
            t.Object({
              ':smile:': t.Optional(t.Object({ usernames: t.Optional(t.Array(t.String())) })),
            }),
          ),
          starred: t.Optional(t.Array(t.Object({}))),
          replies: t.Optional(t.Array(t.String())),
          tcount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tlm: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatGetPinnedMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetPinnedMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetPinnedMessagesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatGetMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChatGetMessagesBody: t.Object(
    {
      messageIds: t.Array(t.String({ minLength: 1 }), {
        minItems: 1,
        maxItems: 100,
        example: ['Xq8sLpW3nZr2TmKeA', 'Bv5nTq7RkWz3YpLcD'],
        description: 'The IDs of the messages to fetch.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1ChatGetMessagesResponse200: t.Object({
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
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChatGetMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatGetMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatGetMessagesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatGetMessagesResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetStarredMessagesQuery: t.Object({
    roomId: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ChatGetStarredMessagesHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1ChatGetStarredMessagesResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          t: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          msg: t.Optional(t.String()),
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
          dcount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          dlm: t.Optional(t.String()),
          starred: t.Optional(t.Array(t.Object({ _id: t.Optional(t.String()) }))),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatGetStarredMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetStarredMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetStarredMessagesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetThreadMessagesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    tmid: t.String(),
    aroundId: t.Optional(t.String()),
  }),
  getApiV1ChatGetThreadMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatGetThreadMessagesResponse200: t.Object({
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
          replies: t.Optional(t.Array(t.String())),
          tcount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tlm: t.Optional(t.String()),
          tmid: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of visible replies returned in this response.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The starting offset of the returned page. When you provide `aroundId`, this is the offset calculated by the server.',
      }),
    ),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The total number of visible replies in the thread. Hidden message-history records are excluded.',
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatGetThreadMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetThreadMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatReadThreadHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChatReadThreadBody: t.Object(
    { tmid: t.String({ minLength: 1, description: "The ID of the thread's main message." }) },
    { additionalProperties: false },
  ),
  postApiV1ChatReadThreadResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChatReadThreadResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatReadThreadResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatReadThreadResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatIgnoreUserQuery: t.Object({
    rid: t.String(),
    userId: t.String(),
    ignore: t.Boolean(),
  }),
  getApiV1ChatIgnoreUserHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ChatIgnoreUserResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getApiV1ChatIgnoreUserResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatIgnoreUserResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatPinMessageHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ChatPinMessageBody: t.Object({
    messageId: t.String({ description: 'The message ID that you want to pin.' }),
  }),
  postApiV1ChatPinMessageResponse200: t.Object({
    message: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        t: t.Optional(t.String()),
        rid: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        msg: t.Optional(t.String()),
        u: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        groupable: t.Optional(t.Boolean()),
        attachments: t.Optional(
          t.Array(
            t.Object({
              text: t.Optional(t.String()),
              author_name: t.Optional(t.String()),
              author_icon: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              attachments: t.Optional(t.Array(t.Object({}))),
            }),
          ),
        ),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChatPinMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatPinMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatUnPinMessageHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChatUnPinMessageBody: t.Object({
    messageId: t.String({ description: 'The message ID you want to to unpin.' }),
  }),
  postApiV1ChatUnPinMessageResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChatUnPinMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatUnPinMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatPostMessageHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChatPostMessageBody: t.Union([
    t.Object({
      alias: t.Optional(
        t.String({
          description:
            'The name to display on the message instead of your name. Your username is still displayed.',
        }),
      ),
      avatar: t.Optional(
        t.String({ description: 'The URL of an image to display as the message avatar.' }),
      ),
      emoji: t.Optional(
        t.String({ example: ':smile:', description: 'An emoji to display as the message avatar.' }),
      ),
      roomId: t.Union([t.String(), t.Array(t.String())], {
        example: '#general',
        description:
          'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
      }),
      text: t.Optional(t.String({ description: 'The message text to send.' })),
      parseUrls: t.Optional(
        t.Boolean({
          description:
            'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
        }),
      ),
      attachments: t.Optional(
        t.Array(
          t.Object({
            audio_url: t.Optional(
              t.String({
                description:
                  "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
              }),
            ),
            author_icon: t.Optional(
              t.String({ description: "Displays a tiny icon to the left of the author's name." }),
            ),
            author_link: t.Optional(
              t.String({
                description:
                  "Providing this makes the author's name clickable and points to the provided link.",
              }),
            ),
            author_name: t.Optional(t.String({ description: 'Name of the author.' })),
            collapsed: t.Optional(
              t.Boolean({
                description:
                  'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
              }),
            ),
            color: t.Optional(
              t.String({
                description:
                  "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
              }),
            ),
            fields: t.Optional(
              t.Array(
                t.Object({
                  short: t.Optional(
                    t.Boolean({ description: 'Whether this field should be a short field.' }),
                  ),
                  title: t.String({ description: 'The title of this field.' }),
                  value: t.String({
                    description: 'The value of this field, displayed underneath the title value.',
                  }),
                }),
              ),
            ),
            image_url: t.Optional(
              t.String({ description: 'The URL of the image to display in the attachment.' }),
            ),
            message_link: t.Optional(
              t.String({
                description:
                  'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
              }),
            ),
            text: t.Optional(t.String({ description: 'The text to display in the attachment.' })),
            thumb_url: t.Optional(
              t.String({
                description:
                  'The URL of a thumbnail image to display to the left of the attachment text.',
              }),
            ),
            title: t.Optional(
              t.String({
                description: 'Title to display for this attachment, displays under the author.',
              }),
            ),
            title_link: t.Optional(
              t.String({
                description: 'Providing this makes the title clickable, pointing to this link.',
              }),
            ),
            title_link_download: t.Optional(
              t.Boolean({
                description:
                  'When this is true, a download icon appears and clicking this saves the link to file.',
              }),
            ),
            ts: t.Optional(
              t.String({ description: 'Displays the time next to the text portion.' }),
            ),
            video_url: t.Optional(
              t.String({
                description:
                  "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
              }),
            ),
          }),
        ),
      ),
      tmid: t.Optional(
        t.String({
          description:
            'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
        }),
      ),
      customFields: t.Optional(
        t.Object(
          {},
          {
            example: { priority: 'high' },
            description:
              "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
          },
        ),
      ),
    }),
    t.Object({
      alias: t.Optional(
        t.String({
          description:
            'The name to display on the message instead of your name. Your username is still displayed.',
        }),
      ),
      avatar: t.Optional(
        t.String({ description: 'The URL of an image to display as the message avatar.' }),
      ),
      channel: t.Union([t.String(), t.Array(t.String())], {
        example: '#test-room',
        description:
          'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
      }),
      emoji: t.Optional(
        t.String({ example: ':smile:', description: 'An emoji to display as the message avatar.' }),
      ),
      text: t.Optional(t.String({ description: 'The message text to send.' })),
      parseUrls: t.Optional(
        t.Boolean({
          description:
            'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
        }),
      ),
      attachments: t.Optional(
        t.Array(
          t.Object({
            audio_url: t.Optional(
              t.String({
                description:
                  "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
              }),
            ),
            author_icon: t.Optional(
              t.String({ description: "Displays a tiny icon to the left of the author's name." }),
            ),
            author_link: t.Optional(
              t.String({
                description:
                  "Providing this makes the author's name clickable and points to the provided link.",
              }),
            ),
            author_name: t.Optional(t.String({ description: 'Name of the author.' })),
            collapsed: t.Optional(
              t.Boolean({
                description:
                  'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
              }),
            ),
            color: t.Optional(
              t.String({
                description:
                  "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
              }),
            ),
            fields: t.Optional(
              t.Array(
                t.Object({
                  short: t.Optional(
                    t.Boolean({ description: 'Whether this field should be a short field.' }),
                  ),
                  title: t.String({ description: 'The title of this field.' }),
                  value: t.String({
                    description: 'The value of this field, displayed underneath the title value.',
                  }),
                }),
              ),
            ),
            image_url: t.Optional(
              t.String({ description: 'The URL of the image to display in the attachment.' }),
            ),
            message_link: t.Optional(
              t.String({
                description:
                  'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
              }),
            ),
            text: t.Optional(t.String({ description: 'The text to display in the attachment.' })),
            thumb_url: t.Optional(
              t.String({
                description:
                  'The URL of a thumbnail image to display to the left of the attachment text.',
              }),
            ),
            title: t.Optional(
              t.String({
                description: 'Title to display for this attachment, displays under the author.',
              }),
            ),
            title_link: t.Optional(
              t.String({
                description: 'Providing this makes the title clickable, pointing to this link.',
              }),
            ),
            title_link_download: t.Optional(
              t.Boolean({
                description:
                  'When this is true, a download icon appears and clicking this saves the link to file.',
              }),
            ),
            ts: t.Optional(
              t.String({ description: 'Displays the time next to the text portion.' }),
            ),
            video_url: t.Optional(
              t.String({
                description:
                  "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
              }),
            ),
          }),
        ),
      ),
      customFields: t.Optional(
        t.Object(
          {},
          {
            example: { priority: 'high' },
            description:
              "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
          },
        ),
      ),
    }),
  ]),
  postApiV1ChatPostMessageResponse200: t.Object({
    ts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    channel: t.Optional(t.String()),
    message: t.Optional(
      t.Object({
        alias: t.Optional(t.String()),
        msg: t.Optional(t.String()),
        attachments: t.Optional(t.Array(t.Object({}))),
        parseUrls: t.Optional(t.Boolean()),
        groupable: t.Optional(t.Boolean()),
        emoji: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        u: t.Optional(
          t.Object({
            _id: t.Optional(t.String()),
            username: t.Optional(t.String()),
            name: t.Optional(t.String()),
          }),
        ),
        rid: t.Optional(t.String()),
        _id: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        md: t.Optional(t.Array(t.Object({}))),
        mentions: t.Optional(t.Array(t.Object({}))),
        channels: t.Optional(t.Array(t.Object({}))),
        urls: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChatPostMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatPostMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatSearchQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    roomId: t.String(),
    searchText: t.String(),
  }),
  getApiV1ChatSearchHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ChatSearchResponse200: t.Object({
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
          mentions: t.Optional(t.Array(t.Object({}))),
          channels: t.Optional(t.Array(t.Object({}))),
          _updatedAt: t.Optional(t.String()),
          score: t.Optional(t.Number()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatSearchResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatSearchResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatSendMessageHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChatSendMessageBody: t.Object({
    message: t.Object(
      {
        t: t.Optional(
          t.String({
            description:
              'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
          }),
        ),
        rid: t.String({ description: 'The room ID where the message is to be sent.' }),
        msg: t.Optional(t.String({ description: 'The message text to send.' })),
        alias: t.Optional(
          t.String({
            description:
              'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
          }),
        ),
        emoji: t.Optional(t.String({ description: 'An emoji to display as the message avatar.' })),
        avatar: t.Optional(
          t.String({
            description:
              'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
          }),
        ),
        attachments: t.Optional(
          t.Array(
            t.Object({
              audio_url: t.Optional(
                t.String({
                  description:
                    "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
                }),
              ),
              author_icon: t.Optional(
                t.String({ description: "Displays a tiny icon to the left of the author's name." }),
              ),
              author_link: t.Optional(
                t.String({
                  description:
                    'Providing this makes the author name clickable and points to this link.',
                }),
              ),
              author_name: t.Optional(t.String({ description: 'Name of the author.' })),
              collapsed: t.Optional(
                t.Boolean({
                  description:
                    'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                }),
              ),
              color: t.Optional(
                t.String({
                  description:
                    "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
                }),
              ),
              fields: t.Optional(
                t.Array(
                  t.Object({
                    short: t.Optional(
                      t.Boolean({ description: 'Whether this field should be a short field.' }),
                    ),
                    title: t.String({ description: 'The title of this field.' }),
                    value: t.String({
                      description: 'The value of this field, displayed underneath the title value.',
                    }),
                  }),
                ),
              ),
              image_url: t.Optional(
                t.String({ description: 'The URL of the image to display in the attachment.' }),
              ),
              message_link: t.Optional(
                t.String({
                  description:
                    'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
                }),
              ),
              text: t.Optional(t.String({ description: 'The text to display in the attachment.' })),
              thumb_url: t.Optional(
                t.String({
                  description:
                    'The URL of a thumbnail image to display to the left of the attachment text.',
                }),
              ),
              title: t.Optional(
                t.String({
                  description: 'Title to display for this attachment, displays under the author.',
                }),
              ),
              title_link: t.Optional(
                t.String({
                  description: 'Providing this makes the title clickable, pointing to this link.',
                }),
              ),
              title_link_download: t.Optional(
                t.Boolean({
                  description:
                    'When this is true, a download icon appears and clicking this saves the link to file.',
                }),
              ),
              ts: t.Optional(
                t.String({ description: 'Displays the time next to the text portion.' }),
              ),
              video_url: t.Optional(
                t.String({
                  description:
                    "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
                }),
              ),
            }),
            { description: 'An array of attachment objects with the following properties.' },
          ),
        ),
        tmid: t.Optional(
          t.String({ description: 'The ID of the message to reply to in a thread.' }),
        ),
        tshow: t.Optional(
          t.Boolean({
            description:
              'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
          }),
        ),
        blocks: t.Optional(
          t.Array(
            t.Object({
              type: t.Optional(t.String()),
              text: t.Optional(
                t.Object({ type: t.Optional(t.String()), text: t.Optional(t.String()) }),
              ),
              fields: t.Optional(
                t.Array(t.Object({ type: t.Optional(t.String()), text: t.Optional(t.String()) })),
              ),
            }),
            {
              description:
                "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
            },
          ),
        ),
        customFields: t.Optional(
          t.Object(
            {},
            {
              example: { priority: 'high' },
              description:
                "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
            },
          ),
        ),
        _id: t.Optional(
          t.String({
            example: 'Kx7Pq2LmZr4TnB9vW',
            description:
              "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
          }),
        ),
        location: t.Optional(
          t.Object(
            {},
            {
              example: { type: 'Point', coordinates: [-46.6333, -23.5505] },
              description:
                "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
            },
          ),
        ),
        groupable: t.Optional(
          t.Boolean({
            example: false,
            description:
              "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
          }),
        ),
        parseUrls: t.Optional(
          t.Boolean({
            example: true,
            description:
              'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
          }),
        ),
        text: t.Optional(
          t.String({
            example: 'Hello from the API',
            description:
              'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
          }),
        ),
        e2e: t.Optional(
          t.String({
            example: 'pending',
            description:
              'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
          }),
        ),
        e2eMentions: t.Optional(
          t.Object(
            {},
            {
              example: { e2eUserMentions: ['@john.doe'], e2eChannelMentions: [] },
              description:
                'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
            },
          ),
        ),
        content: t.Optional(
          t.Object(
            {},
            {
              example: {
                algorithm: 'rc.v2.aes-sha2',
                ciphertext: 'kTnW8xZq0r2YbPpL3sVd',
                iv: 'c2FtcGxlLWl2LXZhbHVl',
                kid: 'a1b2c3d4-kid',
              },
              description:
                'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
            },
          ),
        ),
      },
      {
        description:
          'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
      },
    ),
    previewUrls: t.Optional(t.Array(t.String(), { description: 'The URLs in `msg` to preview.' })),
  }),
  postApiV1ChatSendMessageResponse200: t.Object({
    message: t.Optional(
      t.Object({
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
        md: t.Optional(t.Array(t.Object({}))),
        mentions: t.Optional(t.Array(t.Object({}))),
        channels: t.Optional(t.Array(t.Object({}))),
        urls: t.Optional(t.Array(t.Object({}))),
        _updatedAt: t.Optional(t.String()),
        _id: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ChatSendMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1ChatSendMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatStarMessageHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChatStarMessageBody: t.Object({
    messageId: t.String({ description: 'The message ID to star.' }),
  }),
  postApiV1ChatStarMessageResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChatStarMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatStarMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ChatUnStarMessageHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1ChatUnStarMessageBody: t.Object({
    messageId: t.String({ description: 'The message ID to unstar.' }),
  }),
  postApiV1ChatUnStarMessageResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ChatUnStarMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ChatUnStarMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatSyncThreadsListQuery: t.Object({
    sort: t.Optional(t.Unknown()),
    rid: t.String({ example: 'J8Sqi5zPw62WgE4Md' }),
    updatedSince: t.String({ example: '2026-01-01T00:00:00Z' }),
  }),
  getApiV1ChatSyncThreadsListHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatSyncThreadsListResponse200: t.Object({
    threads: t.Optional(
      t.Object({
        update: t.Optional(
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
              replies: t.Optional(t.Array(t.String())),
              tcount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              tlm: t.Optional(t.String()),
            }),
          ),
        ),
        remove: t.Optional(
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
              replies: t.Optional(t.Array(t.String())),
              tcount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              tlm: t.Optional(t.String()),
              _deletedAt: t.Optional(t.String()),
              __collection__: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatSyncThreadsListResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatSyncThreadsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatSyncThreadMessagesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    updatedSince: t.String(),
    tmid: t.String(),
  }),
  getApiV1ChatSyncThreadMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatSyncThreadMessagesResponse200: t.Object({
    messages: t.Optional(
      t.Object({
        update: t.Optional(
          t.Array(
            t.Object({
              _id: t.Optional(t.String()),
              rid: t.Optional(t.String()),
              tmid: t.Optional(t.String()),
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
          ),
        ),
        remove: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatSyncThreadMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatSyncThreadMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatSyncMessagesQuery: t.Object({
    roomId: t.String(),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lastUpdate: t.Optional(t.Date()),
    fromTs: t.Optional(t.Date()),
    next: t.Optional(t.String()),
    previous: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['UPDATED', 'DELETED'], { default: undefined })),
  }),
  getApiV1ChatSyncMessagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatSyncMessagesResponse200: t.Object({
    result: t.Optional(
      t.Object({
        updated: t.Optional(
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
              msg: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
              alias: t.Optional(t.String()),
              token: t.Optional(t.String()),
              unread: t.Optional(t.Boolean()),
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
              t: t.Optional(t.String()),
              groupable: t.Optional(t.Boolean()),
            }),
          ),
        ),
        deleted: t.Optional(t.Array(t.Object({ _id: t.String(), _deletedAt: t.Date() }))),
        cursor: t.Optional(
          t.Object({
            next: t.Optional(t.Union([t.String(), t.Null()])),
            previous: t.Optional(t.Union([t.String(), t.Null()])),
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatSyncMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatSyncMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ChatGetURLPreviewQuery: t.Object({
    roomId: t.String({ example: 'Xnb2kLD2Pnhdwe3RH' }),
    url: t.String({ example: 'http://www.w3schools.com/tags/movie.mp4' }),
  }),
  getApiV1ChatGetURLPreviewHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ChatGetURLPreviewResponse200: t.Object({
    urlPreview: t.Optional(
      t.Object({
        url: t.Optional(t.String()),
        meta: t.Optional(t.Object({})),
        headers: t.Optional(
          t.Object({ contentLength: t.Optional(t.String()), contentType: t.Optional(t.String()) }),
        ),
        ignoreParse: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ChatGetURLPreviewResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ChatGetURLPreviewResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImBlockUserHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ImBlockUserBody: t.Object({
    roomId: t.String({ description: 'The direct message room ID.' }),
    block: t.Boolean({
      description: 'Set to `true` to block the other user, or `false` to unblock them.',
    }),
  }),
  postApiV1ImBlockUserResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ImBlockUserResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ImBlockUserResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImCloseHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ImCloseBody: t.Object({ roomId: t.String({ description: 'The room ID.' }) }),
  postApiV1ImCloseResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ImCloseResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ImCloseResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ImCountersQuery: t.Object({ roomId: t.String(), userId: t.Optional(t.String()) }),
  getApiV1ImCountersHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ImCountersResponse200: t.Object({
    joined: t.Optional(t.Boolean()),
    members: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unreads: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unreadsFrom: t.Optional(t.String()),
    msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    latest: t.Optional(t.String()),
    userMentions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ImCountersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ImCountersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1DmCreateHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1DmCreateBody: t.Union([
    t.Object({
      username: t.String({
        example: 'kim.dok',
        description: 'The username of the user to open a direct message session.',
      }),
      excludeSelf: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
        }),
      ),
    }),
    t.Object({
      usernames: t.String({
        example: 'kim.dok,g1',
        description: 'Comma-separated list of usernames to open a multiple direct message session.',
      }),
      excludeSelf: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
        }),
      ),
    }),
  ]),
  postApiV1DmCreateResponse200: t.Object({
    room: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        t: t.Optional(t.String()),
        rid: t.Optional(t.String()),
        usernames: t.Optional(t.Array(t.String())),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1DmCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1DmCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImDeleteHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ImDeleteBody: t.Union([
    t.Object({
      roomId: t.String({
        description:
          "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
      }),
    }),
    t.Object({ username: t.String({ description: 'The username of the user in the DM.' }) }),
  ]),
  postApiV1ImDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ImDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ImDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ImFilesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    typeGroup: t.Optional(t.String()),
    name: t.Optional(t.String()),
    roomId: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  getApiV1ImFilesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ImFilesResponse200: t.Object({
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
  getApiV1ImFilesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ImHistoryQuery: t.Object({
    roomId: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    latest: t.Optional(t.String()),
    oldest: t.Optional(t.String()),
    inclusive: t.Optional(t.String()),
    showThreadMessages: t.Optional(t.Boolean()),
    unreads: t.Optional(t.Boolean()),
  }),
  getApiV1ImHistoryHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ImHistoryResponse200: t.Object({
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
  getApiV1ImHistoryResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ImHistoryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ImListEveryoneQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ImListEveryoneHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ImListEveryoneResponse200: t.Object({
    ims: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          t: t.Optional(t.String()),
          usernames: t.Optional(t.Array(t.String())),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ts: t.Optional(t.String()),
          uids: t.Optional(t.Array(t.String())),
          default: t.Optional(t.Boolean()),
          ro: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          _USERNAMES: t.Optional(t.Array(t.String())),
          lastMessage: t.Optional(
            t.Object({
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
              _id: t.Optional(t.String()),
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
                        t.Object({
                          type: t.Optional(t.String()),
                          value: t.Optional(
                            t.Array(
                              t.Object({
                                type: t.Optional(t.String()),
                                value: t.Optional(t.String()),
                                src: t.Optional(
                                  t.Object({
                                    type: t.Optional(t.String()),
                                    value: t.Optional(t.String()),
                                  }),
                                ),
                                label: t.Optional(
                                  t.Array(
                                    t.Object({
                                      type: t.Optional(t.String()),
                                      value: t.Optional(t.String()),
                                    }),
                                  ),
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
            }),
          ),
          lm: t.Optional(t.String()),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ImListEveryoneResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ImListQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ImListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ImListResponse200: t.Object({
    ims: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          t: t.Optional(t.String()),
          usernames: t.Optional(t.Array(t.String())),
          usersCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          msgs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          ts: t.Optional(t.String()),
          uids: t.Optional(t.Array(t.String())),
          encrypted: t.Optional(t.Boolean()),
          default: t.Optional(t.Boolean()),
          ro: t.Optional(t.Boolean()),
          sysMes: t.Optional(t.Boolean()),
          _updatedAt: t.Optional(t.String()),
          _USERNAMES: t.Optional(t.Array(t.String())),
          e2eKeyId: t.Optional(t.String()),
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
                        t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          lm: t.Optional(t.String()),
          topic: t.Optional(t.String()),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ImListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ImMembersQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    roomId: t.Optional(t.String()),
    username: t.Optional(t.String()),
  }),
  getApiV1ImMembersHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ImMembersResponse200: t.Object({
    members: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          status: t.Optional(t.String()),
          name: t.Optional(t.String()),
          utcOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          statusText: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ImMembersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ImMembersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ImMessagesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    roomId: t.Optional(t.String()),
    username: t.Optional(t.String()),
    mentionIds: t.Optional(t.String()),
    starredIds: t.Optional(t.String()),
    pinned: t.Optional(t.String()),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ImMessagesHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ImMessagesResponse200: t.Object({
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
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ImMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ImMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ImMessagesOthersQuery: t.Object({
    roomId: t.String(),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ImMessagesOthersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1ImMessagesOthersResponse200: t.Object({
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
  getApiV1ImMessagesOthersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ route: t.Optional(t.String()) })),
  }),
  getApiV1ImMessagesOthersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImOpenHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ImOpenBody: t.Object({ roomId: t.String({ description: 'The room ID.' }) }),
  postApiV1ImOpenResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ImOpenResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ImOpenResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImSetTopicHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1ImSetTopicBody: t.Object({
    roomId: t.String({ description: 'The room ID of the direct message.' }),
    topic: t.String({ description: 'The topic of the DM.' }),
  }),
  postApiV1ImSetTopicResponse200: t.Object({
    topic: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ImSetTopicResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ImSetTopicResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AutotranslateGetProviderUiMetadataHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1AutotranslateGetProviderUiMetadataResponse200: t.Object({
    providers: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          name: t.Optional(t.String({ description: 'The provider name.' })),
          displayName: t.Optional(
            t.String({ description: 'The provider name to display in the UI.' }),
          ),
        }),
        { description: 'The registered providers, keyed by provider name.' },
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1AutotranslateGetProviderUiMetadataResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AutotranslateGetSupportedLanguagesQuery: t.Object({ targetLanguage: t.String() }),
  getApiV1AutotranslateGetSupportedLanguagesHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1AutotranslateGetSupportedLanguagesResponse200: t.Object({
    languages: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String()),
          supports_formality: t.Optional(t.Boolean()),
          language: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1AutotranslateGetSupportedLanguagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1AutotranslateGetSupportedLanguagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AutotranslateSaveSettingsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1AutotranslateSaveSettingsBody: t.Object({
    roomId: t.String({ description: "The room's id to apply setting." }),
    field: t.String({ description: "The setting to apply to user's subscription." }),
    value: t.Boolean({
      description:
        'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
    }),
    defaultLanguage: t.Optional(t.String({ description: 'The default language.' })),
  }),
  postApiV1AutotranslateSaveSettingsResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1AutotranslateSaveSettingsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AutotranslateTranslateMessageHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1AutotranslateTranslateMessageBody: t.Object({
    messageId: t.String({ description: "The message's id to be translated." }),
    targetLanguage: t.Optional(
      t.String({ description: 'The target language that the message will be translated.' }),
    ),
  }),
  postApiV1AutotranslateTranslateMessageResponse200: t.Object({
    message: t.Optional(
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
        translations: t.Optional(t.Object({ en: t.Optional(t.String()) })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1AutotranslateTranslateMessageResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1AutotranslateTranslateMessageResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AutotranslateTranslateMessageResponse403: t.Object({
    success: t.Literal(false),
    error: t.String(),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
