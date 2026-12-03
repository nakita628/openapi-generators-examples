import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OptionalRoomIdParamsSchema = z.string()
export const OptionalRoomNameParamsSchema = z.string()
export const RoomIdParamsSchema = z.string()
export const OptionalUsernameParamsSchema = z.string()
export const AuthTokenParamsSchema = z.string()
export const UserIdParamsSchema = z.string()
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const CountParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const SortParamsSchema = z.any()
export const FilterNameParamsSchema = z.string()
export const FilterTypeGroupParamsSchema = z.string()

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional() }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional(), error: z.string().exactOptional() }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const postApiV1ChatDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z
    .object({
      roomId: z
        .string()
        .meta({ description: 'The room ID. Required when deleting by `msgId`.' })
        .exactOptional(),
      msgId: z
        .string()
        .meta({ description: 'The ID of the message to delete. Required together with `roomId`.' })
        .exactOptional(),
      fileId: z
        .string()
        .meta({
          description:
            'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
        })
        .exactOptional(),
      asUser: z
        .boolean()
        .meta({
          description:
            'Should the message be deleted as the user who sent it? It is `false` by default.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Provide either `roomId` and `msgId` together, or `fileId` on its own.' }),
  response: z.object({
    _id: z.string().exactOptional(),
    ts: z.string().exactOptional(),
    message: z
      .object({
        _id: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ChatReactHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    messageId: z.string().meta({ description: 'The message ID to react to.' }),
    emoji: z
      .string()
      .meta({
        description:
          "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
      })
      .exactOptional(),
    reaction: z
      .string()
      .meta({
        description:
          "The reaction to use. It's required if you aren't using the `emoji` parameter.",
      })
      .exactOptional(),
    shouldReact: z
      .boolean()
      .meta({ description: 'Boolean to specify if the reaction should be added or removed.' })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ChatUpdateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    roomId: z.string().meta({ description: 'The room ID where the message is.' }),
    msgId: z.string().meta({ description: 'The message ID to update.' }),
    text: z.string().meta({ description: 'Updated text for the message.' }),
    previewUrls: z
      .array(z.string())
      .meta({
        description: 'An array to define which URL previews should be retrieved from each message.',
      })
      .exactOptional(),
    customFields: z
      .object({})
      .meta({
        description:
          "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
        examples: [{ priority: 'high' }],
      })
      .exactOptional(),
  }),
  response: z.object({
    message: z
      .object({
        _id: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
        urls: z
          .array(
            z.object({
              url: z.string().exactOptional(),
              meta: z.object({}).exactOptional(),
              ignoreParse: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        mentions: z.array(z.object({})).exactOptional(),
        channels: z.array(z.object({})).exactOptional(),
        md: z
          .array(
            z.object({
              type: z.string().exactOptional(),
              value: z
                .array(
                  z.object({ type: z.string().exactOptional(), value: z.string().exactOptional() }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        editedAt: z.string().exactOptional(),
        editedBy: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ChatReportMessageHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    messageId: z.string().meta({ description: 'The message ID to report.' }),
    description: z.string().meta({ description: 'The description of report.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ChatFollowMessageHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({ mid: z.string().meta({ description: 'The `id` of the message to follow.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ChatUnfollowMessageHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({ mid: z.string().meta({ description: 'The message ID to unfollow.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1ChatGetMessageHandler = defineHandler({
  query: z.object({ msgId: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    message: z
      .object({
        _id: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
        reactions: z
          .object({
            ':frowning2:': z
              .object({ usernames: z.array(z.string()).exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        mentions: z.array(z.object({})).exactOptional(),
        channels: z.array(z.object({})).exactOptional(),
        starred: z.object({ _id: z.string().exactOptional() }).exactOptional(),
        t: z.string().exactOptional(),
        groupable: z.boolean().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatGetThreadsListHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    rid: z.string(),
    type: z.string().exactOptional(),
    text: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    threads: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          urls: z.array(z.object({})).exactOptional(),
          mentions: z.array(z.object({})).exactOptional(),
          channels: z.array(z.object({})).exactOptional(),
          md: z
            .array(
              z.object({
                type: z.string().exactOptional(),
                value: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          reactions: z
            .object({
              ':smile:': z
                .object({ usernames: z.array(z.string()).exactOptional() })
                .exactOptional(),
            })
            .exactOptional(),
          starred: z.array(z.object({})).exactOptional(),
          pinned: z.boolean().exactOptional(),
          pinnedAt: z.string().exactOptional(),
          pinnedBy: z
            .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
            .exactOptional(),
          replies: z.array(z.string()).exactOptional(),
          tcount: z.int().exactOptional(),
          tlm: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatGetDeletedMessagesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    since: z.string(),
    roomId: z.string(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z.array(z.object({ _id: z.string().exactOptional() })).exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatGetDiscussionsHandler = defineHandler({
  query: z.object({
    roomId: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    text: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          t: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          groupable: z.boolean().exactOptional(),
          drid: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          dcount: z.int().exactOptional(),
          dlm: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatGetMentionedMessagesHandler = defineHandler({
  query: z.object({
    roomId: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          urls: z.array(z.object({})).exactOptional(),
          mentions: z
            .array(
              z.object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
                type: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          channels: z.array(z.object({})).exactOptional(),
          md: z
            .array(
              z.object({
                type: z.string().exactOptional(),
                value: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatGetMessageReadReceiptsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    messageId: z.string(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    receipts: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          roomId: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          messageId: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          user: z
            .object({
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              _id: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatGetPinnedMessagesHandler = defineHandler({
  query: z.object({
    roomId: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          urls: z.array(z.object({})).exactOptional(),
          mentions: z.array(z.object({})).exactOptional(),
          channels: z.array(z.object({})).exactOptional(),
          md: z
            .array(
              z.object({
                type: z.string().exactOptional(),
                value: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          pinned: z.boolean().exactOptional(),
          pinnedAt: z.string().exactOptional(),
          pinnedBy: z
            .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
            .exactOptional(),
          reactions: z
            .object({
              ':smile:': z
                .object({ usernames: z.array(z.string()).exactOptional() })
                .exactOptional(),
            })
            .exactOptional(),
          starred: z.array(z.object({})).exactOptional(),
          replies: z.array(z.string()).exactOptional(),
          tcount: z.int().exactOptional(),
          tlm: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ChatGetMessagesHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.strictObject({
    messageIds: z
      .array(z.string().min(1))
      .min(1)
      .max(100)
      .meta({
        description: 'The IDs of the messages to fetch.',
        examples: [['Xq8sLpW3nZr2TmKeA', 'Bv5nTq7RkWz3YpLcD']],
      }),
  }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          mentions: z.array(z.object({})).exactOptional(),
          channels: z.array(z.object({})).exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatGetStarredMessagesHandler = defineHandler({
  query: z.object({
    roomId: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          t: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          groupable: z.boolean().exactOptional(),
          drid: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          dcount: z.int().exactOptional(),
          dlm: z.string().exactOptional(),
          starred: z.array(z.object({ _id: z.string().exactOptional() })).exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatGetThreadMessagesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    tmid: z.string(),
    aroundId: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          mentions: z.array(z.object({})).exactOptional(),
          channels: z.array(z.object({})).exactOptional(),
          replies: z.array(z.string()).exactOptional(),
          tcount: z.int().exactOptional(),
          tlm: z.string().exactOptional(),
          tmid: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z
      .int()
      .meta({ description: 'The number of visible replies returned in this response.' })
      .exactOptional(),
    offset: z
      .int()
      .meta({
        description:
          'The starting offset of the returned page. When you provide `aroundId`, this is the offset calculated by the server.',
      })
      .exactOptional(),
    total: z
      .int()
      .meta({
        description:
          'The total number of visible replies in the thread. Hidden message-history records are excluded.',
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ChatReadThreadHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.strictObject({
    tmid: z.string().min(1).meta({ description: "The ID of the thread's main message." }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1ChatIgnoreUserHandler = defineHandler({
  query: z.object({ rid: z.string(), userId: z.string(), ignore: z.stringbool() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ChatPinMessageHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    messageId: z.string().meta({ description: 'The message ID that you want to pin.' }),
  }),
  response: z.object({
    message: z
      .object({
        _id: z.string().exactOptional(),
        t: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        groupable: z.boolean().exactOptional(),
        attachments: z
          .array(
            z.object({
              text: z.string().exactOptional(),
              author_name: z.string().exactOptional(),
              author_icon: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              attachments: z.array(z.object({})).exactOptional(),
            }),
          )
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ChatUnPinMessageHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    messageId: z.string().meta({ description: 'The message ID you want to to unpin.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ChatPostMessageHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.xor([
    z.object({
      alias: z
        .string()
        .meta({
          description:
            'The name to display on the message instead of your name. Your username is still displayed.',
        })
        .exactOptional(),
      avatar: z
        .string()
        .meta({ description: 'The URL of an image to display as the message avatar.' })
        .exactOptional(),
      emoji: z
        .string()
        .meta({ description: 'An emoji to display as the message avatar.', examples: [':smile:'] })
        .exactOptional(),
      roomId: z
        .xor([z.string(), z.array(z.string())])
        .meta({
          description:
            'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
          examples: ['#general'],
        }),
      text: z.string().meta({ description: 'The message text to send.' }).exactOptional(),
      parseUrls: z
        .boolean()
        .meta({
          description:
            'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
        })
        .exactOptional(),
      attachments: z
        .array(
          z.object({
            audio_url: z
              .string()
              .meta({
                description:
                  "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
              })
              .exactOptional(),
            author_icon: z
              .string()
              .meta({ description: "Displays a tiny icon to the left of the author's name." })
              .exactOptional(),
            author_link: z
              .string()
              .meta({
                description:
                  "Providing this makes the author's name clickable and points to the provided link.",
              })
              .exactOptional(),
            author_name: z.string().meta({ description: 'Name of the author.' }).exactOptional(),
            collapsed: z
              .boolean()
              .meta({
                description:
                  'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
              })
              .exactOptional(),
            color: z
              .string()
              .meta({
                description:
                  "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
              })
              .exactOptional(),
            fields: z
              .array(
                z.object({
                  short: z
                    .boolean()
                    .meta({ description: 'Whether this field should be a short field.' })
                    .exactOptional(),
                  title: z.string().meta({ description: 'The title of this field.' }),
                  value: z
                    .string()
                    .meta({
                      description: 'The value of this field, displayed underneath the title value.',
                    }),
                }),
              )
              .exactOptional(),
            image_url: z
              .string()
              .meta({ description: 'The URL of the image to display in the attachment.' })
              .exactOptional(),
            message_link: z
              .string()
              .meta({
                description:
                  'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
              })
              .exactOptional(),
            text: z
              .string()
              .meta({ description: 'The text to display in the attachment.' })
              .exactOptional(),
            thumb_url: z
              .string()
              .meta({
                description:
                  'The URL of a thumbnail image to display to the left of the attachment text.',
              })
              .exactOptional(),
            title: z
              .string()
              .meta({
                description: 'Title to display for this attachment, displays under the author.',
              })
              .exactOptional(),
            title_link: z
              .string()
              .meta({
                description: 'Providing this makes the title clickable, pointing to this link.',
              })
              .exactOptional(),
            title_link_download: z
              .boolean()
              .meta({
                description:
                  'When this is true, a download icon appears and clicking this saves the link to file.',
              })
              .exactOptional(),
            ts: z
              .string()
              .meta({ description: 'Displays the time next to the text portion.' })
              .exactOptional(),
            video_url: z
              .string()
              .meta({
                description:
                  "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      tmid: z
        .string()
        .meta({
          description:
            'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
        })
        .exactOptional(),
      customFields: z
        .object({})
        .meta({
          description:
            "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
          examples: [{ priority: 'high' }],
        })
        .exactOptional(),
    }),
    z.object({
      alias: z
        .string()
        .meta({
          description:
            'The name to display on the message instead of your name. Your username is still displayed.',
        })
        .exactOptional(),
      avatar: z
        .string()
        .meta({ description: 'The URL of an image to display as the message avatar.' })
        .exactOptional(),
      channel: z
        .xor([z.string(), z.array(z.string())])
        .meta({
          description:
            'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
          examples: ['#test-room'],
        }),
      emoji: z
        .string()
        .meta({ description: 'An emoji to display as the message avatar.', examples: [':smile:'] })
        .exactOptional(),
      text: z.string().meta({ description: 'The message text to send.' }).exactOptional(),
      parseUrls: z
        .boolean()
        .meta({
          description:
            'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
        })
        .exactOptional(),
      attachments: z
        .array(
          z.object({
            audio_url: z
              .string()
              .meta({
                description:
                  "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
              })
              .exactOptional(),
            author_icon: z
              .string()
              .meta({ description: "Displays a tiny icon to the left of the author's name." })
              .exactOptional(),
            author_link: z
              .string()
              .meta({
                description:
                  "Providing this makes the author's name clickable and points to the provided link.",
              })
              .exactOptional(),
            author_name: z.string().meta({ description: 'Name of the author.' }).exactOptional(),
            collapsed: z
              .boolean()
              .meta({
                description:
                  'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
              })
              .exactOptional(),
            color: z
              .string()
              .meta({
                description:
                  "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
              })
              .exactOptional(),
            fields: z
              .array(
                z.object({
                  short: z
                    .boolean()
                    .meta({ description: 'Whether this field should be a short field.' })
                    .exactOptional(),
                  title: z.string().meta({ description: 'The title of this field.' }),
                  value: z
                    .string()
                    .meta({
                      description: 'The value of this field, displayed underneath the title value.',
                    }),
                }),
              )
              .exactOptional(),
            image_url: z
              .string()
              .meta({ description: 'The URL of the image to display in the attachment.' })
              .exactOptional(),
            message_link: z
              .string()
              .meta({
                description:
                  'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
              })
              .exactOptional(),
            text: z
              .string()
              .meta({ description: 'The text to display in the attachment.' })
              .exactOptional(),
            thumb_url: z
              .string()
              .meta({
                description:
                  'The URL of a thumbnail image to display to the left of the attachment text.',
              })
              .exactOptional(),
            title: z
              .string()
              .meta({
                description: 'Title to display for this attachment, displays under the author.',
              })
              .exactOptional(),
            title_link: z
              .string()
              .meta({
                description: 'Providing this makes the title clickable, pointing to this link.',
              })
              .exactOptional(),
            title_link_download: z
              .boolean()
              .meta({
                description:
                  'When this is true, a download icon appears and clicking this saves the link to file.',
              })
              .exactOptional(),
            ts: z
              .string()
              .meta({ description: 'Displays the time next to the text portion.' })
              .exactOptional(),
            video_url: z
              .string()
              .meta({
                description:
                  "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      customFields: z
        .object({})
        .meta({
          description:
            "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
          examples: [{ priority: 'high' }],
        })
        .exactOptional(),
    }),
  ]),
  response: z.object({
    ts: z.int().exactOptional(),
    channel: z.string().exactOptional(),
    message: z
      .object({
        alias: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        attachments: z.array(z.object({})).exactOptional(),
        parseUrls: z.boolean().exactOptional(),
        groupable: z.boolean().exactOptional(),
        emoji: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        rid: z.string().exactOptional(),
        _id: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        md: z.array(z.object({})).exactOptional(),
        mentions: z.array(z.object({})).exactOptional(),
        channels: z.array(z.object({})).exactOptional(),
        urls: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatSearchHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    roomId: z.string(),
    searchText: z.string(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          mentions: z.array(z.object({})).exactOptional(),
          channels: z.array(z.object({})).exactOptional(),
          _updatedAt: z.string().exactOptional(),
          score: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ChatSendMessageHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    message: z
      .object({
        t: z
          .string()
          .meta({
            description:
              'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
          })
          .exactOptional(),
        rid: z.string().meta({ description: 'The room ID where the message is to be sent.' }),
        msg: z.string().meta({ description: 'The message text to send.' }).exactOptional(),
        alias: z
          .string()
          .meta({
            description:
              'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
          })
          .exactOptional(),
        emoji: z
          .string()
          .meta({ description: 'An emoji to display as the message avatar.' })
          .exactOptional(),
        avatar: z
          .string()
          .meta({
            description:
              'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
          })
          .exactOptional(),
        attachments: z
          .array(
            z.object({
              audio_url: z
                .string()
                .meta({
                  description:
                    "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
                })
                .exactOptional(),
              author_icon: z
                .string()
                .meta({ description: "Displays a tiny icon to the left of the author's name." })
                .exactOptional(),
              author_link: z
                .string()
                .meta({
                  description:
                    'Providing this makes the author name clickable and points to this link.',
                })
                .exactOptional(),
              author_name: z.string().meta({ description: 'Name of the author.' }).exactOptional(),
              collapsed: z
                .boolean()
                .meta({
                  description:
                    'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                })
                .exactOptional(),
              color: z
                .string()
                .meta({
                  description:
                    "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
                })
                .exactOptional(),
              fields: z
                .array(
                  z.object({
                    short: z
                      .boolean()
                      .meta({ description: 'Whether this field should be a short field.' })
                      .exactOptional(),
                    title: z.string().meta({ description: 'The title of this field.' }),
                    value: z
                      .string()
                      .meta({
                        description:
                          'The value of this field, displayed underneath the title value.',
                      }),
                  }),
                )
                .exactOptional(),
              image_url: z
                .string()
                .meta({ description: 'The URL of the image to display in the attachment.' })
                .exactOptional(),
              message_link: z
                .string()
                .meta({
                  description:
                    'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
                })
                .exactOptional(),
              text: z
                .string()
                .meta({ description: 'The text to display in the attachment.' })
                .exactOptional(),
              thumb_url: z
                .string()
                .meta({
                  description:
                    'The URL of a thumbnail image to display to the left of the attachment text.',
                })
                .exactOptional(),
              title: z
                .string()
                .meta({
                  description: 'Title to display for this attachment, displays under the author.',
                })
                .exactOptional(),
              title_link: z
                .string()
                .meta({
                  description: 'Providing this makes the title clickable, pointing to this link.',
                })
                .exactOptional(),
              title_link_download: z
                .boolean()
                .meta({
                  description:
                    'When this is true, a download icon appears and clicking this saves the link to file.',
                })
                .exactOptional(),
              ts: z
                .string()
                .meta({ description: 'Displays the time next to the text portion.' })
                .exactOptional(),
              video_url: z
                .string()
                .meta({
                  description:
                    "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'An array of attachment objects with the following properties.' })
          .exactOptional(),
        tmid: z
          .string()
          .meta({ description: 'The ID of the message to reply to in a thread.' })
          .exactOptional(),
        tshow: z
          .boolean()
          .meta({
            description:
              'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
          })
          .exactOptional(),
        blocks: z
          .array(
            z.object({
              type: z.string().exactOptional(),
              text: z
                .object({ type: z.string().exactOptional(), text: z.string().exactOptional() })
                .exactOptional(),
              fields: z
                .array(
                  z.object({ type: z.string().exactOptional(), text: z.string().exactOptional() }),
                )
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
            examples: [{ priority: 'high' }],
          })
          .exactOptional(),
        _id: z
          .string()
          .meta({
            description:
              "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
            examples: ['Kx7Pq2LmZr4TnB9vW'],
          })
          .exactOptional(),
        location: z
          .object({})
          .meta({
            description:
              "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
            examples: [{ type: 'Point', coordinates: [-46.6333, -23.5505] }],
          })
          .exactOptional(),
        groupable: z
          .boolean()
          .meta({
            description:
              "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
            examples: [false],
          })
          .exactOptional(),
        parseUrls: z
          .boolean()
          .meta({
            description:
              'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
            examples: [true],
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
            examples: ['Hello from the API'],
          })
          .exactOptional(),
        e2e: z
          .string()
          .meta({
            description:
              'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
            examples: ['pending'],
          })
          .exactOptional(),
        e2eMentions: z
          .object({})
          .meta({
            description:
              'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
            examples: [{ e2eUserMentions: ['@john.doe'], e2eChannelMentions: [] }],
          })
          .exactOptional(),
        content: z
          .object({})
          .meta({
            description:
              'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
            examples: [
              {
                algorithm: 'rc.v2.aes-sha2',
                ciphertext: 'kTnW8xZq0r2YbPpL3sVd',
                iv: 'c2FtcGxlLWl2LXZhbHVl',
                kid: 'a1b2c3d4-kid',
              },
            ],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
      }),
    previewUrls: z
      .array(z.string())
      .meta({ description: 'The URLs in `msg` to preview.' })
      .exactOptional(),
  }),
  response: z.object({
    message: z
      .object({
        rid: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        md: z.array(z.object({})).exactOptional(),
        mentions: z.array(z.object({})).exactOptional(),
        channels: z.array(z.object({})).exactOptional(),
        urls: z.array(z.object({})).exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ChatStarMessageHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({ messageId: z.string().meta({ description: 'The message ID to star.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ChatUnStarMessageHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({ messageId: z.string().meta({ description: 'The message ID to unstar.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1ChatSyncThreadsListHandler = defineHandler({
  query: z.object({
    sort: z.any().exactOptional(),
    rid: z.string().meta({ examples: ['J8Sqi5zPw62WgE4Md'] }),
    updatedSince: z.string().meta({ examples: ['2026-01-01T00:00:00Z'] }),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    threads: z
      .object({
        update: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              replies: z.array(z.string()).exactOptional(),
              tcount: z.int().exactOptional(),
              tlm: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        remove: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              replies: z.array(z.string()).exactOptional(),
              tcount: z.int().exactOptional(),
              tlm: z.string().exactOptional(),
              _deletedAt: z.string().exactOptional(),
              __collection__: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatSyncThreadMessagesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    updatedSince: z.string(),
    tmid: z.string(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .object({
        update: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              tmid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
            }),
          )
          .exactOptional(),
        remove: z.array(z.object({})).exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatSyncMessagesHandler = defineHandler({
  query: z.object({
    roomId: z.string(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
    fromTs: z.iso.datetime({ offset: true }).exactOptional(),
    next: z.string().exactOptional(),
    previous: z.string().exactOptional(),
    type: z.enum(['UPDATED', 'DELETED']).exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    result: z
      .object({
        updated: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              token: z.string().exactOptional(),
              unread: z.boolean().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              t: z.string().exactOptional(),
              groupable: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        deleted: z
          .array(z.object({ _id: z.string(), _deletedAt: z.iso.datetime({ offset: true }) }))
          .exactOptional(),
        cursor: z
          .object({
            next: z.string().nullable().exactOptional(),
            previous: z.string().nullable().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ChatGetURLPreviewHandler = defineHandler({
  query: z.object({
    roomId: z.string().meta({ examples: ['Xnb2kLD2Pnhdwe3RH'] }),
    url: z.string().meta({ examples: ['http://www.w3schools.com/tags/movie.mp4'] }),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    urlPreview: z
      .object({
        url: z.string().exactOptional(),
        meta: z.object({}).exactOptional(),
        headers: z
          .object({
            contentLength: z.string().exactOptional(),
            contentType: z.string().exactOptional(),
          })
          .exactOptional(),
        ignoreParse: z.boolean().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ImBlockUserHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    roomId: z.string().meta({ description: 'The direct message room ID.' }),
    block: z
      .boolean()
      .meta({ description: 'Set to `true` to block the other user, or `false` to unblock them.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1DmCloseHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({ roomId: z.string().meta({ description: 'The room ID.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1DmCountersHandler = defineHandler({
  query: z.object({ roomId: z.string(), userId: z.string().exactOptional() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    joined: z.boolean().exactOptional(),
    members: z.int().exactOptional(),
    unreads: z.int().exactOptional(),
    unreadsFrom: z.string().exactOptional(),
    msgs: z.int().exactOptional(),
    latest: z.string().exactOptional(),
    userMentions: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1DmCreateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.xor([
    z.object({
      username: z
        .string()
        .meta({
          description: 'The username of the user to open a direct message session.',
          examples: ['kim.dok'],
        }),
      excludeSelf: z
        .boolean()
        .meta({
          description:
            'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
          examples: [false],
        })
        .exactOptional(),
    }),
    z.object({
      usernames: z
        .string()
        .meta({
          description:
            'Comma-separated list of usernames to open a multiple direct message session.',
          examples: ['kim.dok,g1'],
        }),
      excludeSelf: z
        .boolean()
        .meta({
          description:
            'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
          examples: [true],
        })
        .exactOptional(),
    }),
  ]),
  response: z.object({
    room: z
      .object({
        _id: z.string().exactOptional(),
        t: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        usernames: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1DmDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.xor([
    z.object({
      roomId: z
        .string()
        .meta({
          description:
            "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
        }),
    }),
    z.object({ username: z.string().meta({ description: 'The username of the user in the DM.' }) }),
  ]),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1DmFilesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    typeGroup: z.string().exactOptional(),
    name: z.string().exactOptional(),
    roomId: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    files: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          size: z.int().exactOptional(),
          type: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          store: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          complete: z.boolean().exactOptional(),
          etag: z.string().exactOptional(),
          path: z.string().exactOptional(),
          progress: z.int().exactOptional(),
          token: z.string().exactOptional(),
          uploadedAt: z.string().exactOptional(),
          uploading: z.boolean().exactOptional(),
          url: z.string().exactOptional(),
          typeGroup: z.string().exactOptional(),
          user: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1DmHistoryHandler = defineHandler({
  query: z.object({
    roomId: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    latest: z.string().exactOptional(),
    oldest: z.string().exactOptional(),
    inclusive: z.string().exactOptional(),
    showThreadMessages: z.stringbool().exactOptional(),
    unreads: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          u: z
            .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          t: z.string().exactOptional(),
          groupable: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1DmListEveryoneHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    ims: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          t: z.string().exactOptional(),
          usernames: z.array(z.string()).exactOptional(),
          usersCount: z.int().exactOptional(),
          msgs: z.int().exactOptional(),
          ts: z.string().exactOptional(),
          uids: z.array(z.string()).exactOptional(),
          default: z.boolean().exactOptional(),
          ro: z.boolean().exactOptional(),
          sysMes: z.boolean().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          _USERNAMES: z.array(z.string()).exactOptional(),
          lastMessage: z
            .object({
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _id: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z
                .array(
                  z.object({ url: z.string().exactOptional(), meta: z.object({}).exactOptional() }),
                )
                .exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z
                            .array(
                              z.object({
                                type: z.string().exactOptional(),
                                value: z.string().exactOptional(),
                                src: z
                                  .object({
                                    type: z.string().exactOptional(),
                                    value: z.string().exactOptional(),
                                  })
                                  .exactOptional(),
                                label: z
                                  .array(
                                    z.object({
                                      type: z.string().exactOptional(),
                                      value: z.string().exactOptional(),
                                    }),
                                  )
                                  .exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          lm: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    offset: z.int().exactOptional(),
    count: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1DmListHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    ims: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          t: z.string().exactOptional(),
          usernames: z.array(z.string()).exactOptional(),
          usersCount: z.int().exactOptional(),
          msgs: z.int().exactOptional(),
          ts: z.string().exactOptional(),
          uids: z.array(z.string()).exactOptional(),
          encrypted: z.boolean().exactOptional(),
          default: z.boolean().exactOptional(),
          ro: z.boolean().exactOptional(),
          sysMes: z.boolean().exactOptional(),
          _updatedAt: z.string().exactOptional(),
          _USERNAMES: z.array(z.string()).exactOptional(),
          e2eKeyId: z.string().exactOptional(),
          lastMessage: z
            .object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z
                .array(
                  z.object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          lm: z.string().exactOptional(),
          topic: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    offset: z.int().exactOptional(),
    count: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1DmMembersHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    roomId: z.string().exactOptional(),
    username: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    members: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          username: z.string().exactOptional(),
          status: z.string().exactOptional(),
          name: z.string().exactOptional(),
          utcOffset: z.int().exactOptional(),
          statusText: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1DmMessagesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    roomId: z.string().exactOptional(),
    username: z.string().exactOptional(),
    mentionIds: z.string().exactOptional(),
    starredIds: z.string().exactOptional(),
    pinned: z.string().exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          u: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          urls: z.array(z.object({})).exactOptional(),
          mentions: z.array(z.object({})).exactOptional(),
          channels: z.array(z.object({})).exactOptional(),
          md: z
            .array(
              z.object({
                type: z.string().exactOptional(),
                value: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1DmMessagesOthersHandler = defineHandler({
  query: z.object({
    roomId: z.string(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          msg: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          u: z
            .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          t: z.string().exactOptional(),
          groupable: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1DmOpenHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({ roomId: z.string().meta({ description: 'The room ID.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1DmSetTopicHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    roomId: z.string().meta({ description: 'The room ID of the direct message.' }),
    topic: z.string().meta({ description: 'The topic of the DM.' }),
  }),
  response: z.object({ topic: z.string().exactOptional(), success: z.boolean().exactOptional() }),
})

export const getApiV1AutotranslateGetProviderUiMetadataHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    providers: z
      .record(
        z.string(),
        z.object({
          name: z.string().meta({ description: 'The provider name.' }).exactOptional(),
          displayName: z
            .string()
            .meta({ description: 'The provider name to display in the UI.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The registered providers, keyed by provider name.' })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1AutotranslateGetSupportedLanguagesHandler = defineHandler({
  query: z.object({ targetLanguage: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    languages: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          supports_formality: z.boolean().exactOptional(),
          language: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1AutotranslateSaveSettingsHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    roomId: z.string().meta({ description: "The room's id to apply setting." }),
    field: z.string().meta({ description: "The setting to apply to user's subscription." }),
    value: z
      .boolean()
      .meta({
        description:
          'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
      }),
    defaultLanguage: z.string().meta({ description: 'The default language.' }).exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1AutotranslateTranslateMessageHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    messageId: z.string().meta({ description: "The message's id to be translated." }),
    targetLanguage: z
      .string()
      .meta({ description: 'The target language that the message will be translated.' })
      .exactOptional(),
  }),
  response: z.object({
    message: z
      .object({
        _id: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        msg: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        u: z
          .object({
            _id: z.string().exactOptional(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
          })
          .exactOptional(),
        _updatedAt: z.string().exactOptional(),
        mentions: z.array(z.object({})).exactOptional(),
        channels: z.array(z.object({})).exactOptional(),
        translations: z.object({ en: z.string().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})
