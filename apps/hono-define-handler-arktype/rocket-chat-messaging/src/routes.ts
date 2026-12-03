import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OptionalRoomIdParamsSchema = type('string')
export const OptionalRoomNameParamsSchema = type('string')
export const RoomIdParamsSchema = type('string')
export const OptionalUsernameParamsSchema = type('string')
export const AuthTokenParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamsSchema = type('unknown')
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

export const postApiV1ChatDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roomId?': type('string').describe('The room ID. Required when deleting by `msgId`.'),
      'msgId?': type('string').describe(
        'The ID of the message to delete. Required together with `roomId`.',
      ),
      'fileId?': type('string').describe(
        'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
      ),
      'asUser?': type('boolean').describe(
        'Should the message be deleted as the user who sent it? It is `false` by default.',
      ),
    }).describe('Provide either `roomId` and `msgId` together, or `fileId` on its own.')[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      '_id?': 'string',
      'ts?': 'string',
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChatReactHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      messageId: type('string').describe('The message ID to react to.'),
      'emoji?': type('string').describe(
        "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
      ),
      'reaction?': type('string').describe(
        "The reaction to use. It's required if you aren't using the `emoji` parameter.",
      ),
      'shouldReact?': type('boolean').describe(
        'Boolean to specify if the reaction should be added or removed.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChatUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The room ID where the message is.'),
      msgId: type('string').describe('The message ID to update.'),
      text: type('string').describe('Updated text for the message.'),
      'previewUrls?': type('string[]').describe(
        'An array to define which URL previews should be retrieved from each message.',
      ),
      'customFields?': type({}).describe(
        "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'urls?': type(
          type({ 'url?': 'string', 'meta?': type({}), 'ignoreParse?': 'boolean' }),
        ).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'md?': type(
          type({
            'type?': 'string',
            'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
          }),
        ).array(),
        'editedAt?': 'string',
        'editedBy?': type({ '_id?': 'string', 'username?': 'string' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChatReportMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      messageId: type('string').describe('The message ID to report.'),
      description: type('string').describe('The description of report.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChatFollowMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ mid: type('string').describe('The `id` of the message to follow.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChatUnfollowMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ mid: type('string').describe('The message ID to unfollow.') })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1ChatGetMessageHandler = defineHandler({
  query: { '~standard': type({ msgId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'alias?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'reactions?': type({ ':frowning2:?': type({ 'usernames?': 'string[]' }) }),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'starred?': type({ '_id?': 'string' }),
        't?': 'string',
        'groupable?': 'boolean',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatGetThreadsListHandler = defineHandler({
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
      rid: 'string',
      'type?': 'string',
      'text?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'threads?': type(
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
          'reactions?': type({ ':smile:?': type({ 'usernames?': 'string[]' }) }),
          'starred?': type(type({})).array(),
          'pinned?': 'boolean',
          'pinnedAt?': 'string',
          'pinnedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'replies?': 'string[]',
          'tcount?': 'number.integer',
          'tlm?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatGetDeletedMessagesHandler = defineHandler({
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
      since: 'string',
      roomId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'messages?': type(type({ '_id?': 'string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatGetDiscussionsHandler = defineHandler({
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
      'text?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'messages?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'rid?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'groupable?': 'boolean',
          'drid?': 'string',
          '_updatedAt?': 'string',
          'dcount?': 'number.integer',
          'dlm?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatGetMentionedMessagesHandler = defineHandler({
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
      'messages?': type(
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
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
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

export const getApiV1ChatGetMessageReadReceiptsHandler = defineHandler({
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
      messageId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'receipts?': type(
        type({
          '_id?': 'string',
          'roomId?': 'string',
          'userId?': 'string',
          'messageId?': 'string',
          'ts?': 'string',
          'user?': type({ 'username?': 'string', 'name?': 'string', '_id?': 'string' }),
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatGetPinnedMessagesHandler = defineHandler({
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
          'pinned?': 'boolean',
          'pinnedAt?': 'string',
          'pinnedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'reactions?': type({ ':smile:?': type({ 'usernames?': 'string[]' }) }),
          'starred?': type(type({})).array(),
          'replies?': 'string[]',
          'tcount?': 'number.integer',
          'tlm?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChatGetMessagesHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      messageIds: type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 100'))
        .describe('The IDs of the messages to fetch.'),
      '+': 'reject',
    })['~standard'],
  },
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
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatGetStarredMessagesHandler = defineHandler({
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
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'messages?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'rid?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'groupable?': 'boolean',
          'drid?': 'string',
          '_updatedAt?': 'string',
          'dcount?': 'number.integer',
          'dlm?': 'string',
          'starred?': type(type({ '_id?': 'string' })).array(),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatGetThreadMessagesHandler = defineHandler({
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
      tmid: 'string',
      'aroundId?': 'string',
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
          'replies?': 'string[]',
          'tcount?': 'number.integer',
          'tlm?': 'string',
          'tmid?': 'string',
        }),
      ).array(),
      'count?': type('number.integer').describe(
        'The number of visible replies returned in this response.',
      ),
      'offset?': type('number.integer').describe(
        'The starting offset of the returned page. When you provide `aroundId`, this is the offset calculated by the server.',
      ),
      'total?': type('number.integer').describe(
        'The total number of visible replies in the thread. Hidden message-history records are excluded.',
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChatReadThreadHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      tmid: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("The ID of the thread's main message."),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1ChatIgnoreUserHandler = defineHandler({
  query: {
    '~standard': type({
      rid: 'string',
      userId: 'string',
      ignore: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChatPinMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      messageId: type('string').describe('The message ID that you want to pin.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type({
        '_id?': 'string',
        't?': 'string',
        'rid?': 'string',
        'ts?': 'string',
        'msg?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'groupable?': 'boolean',
        'attachments?': type(
          type({
            'text?': 'string',
            'author_name?': 'string',
            'author_icon?': 'string',
            'ts?': 'string',
            'attachments?': type(type({})).array(),
          }),
        ).array(),
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChatUnPinMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      messageId: type('string').describe('The message ID you want to to unpin.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChatPostMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'alias?': type('string').describe(
          'The name to display on the message instead of your name. Your username is still displayed.',
        ),
        'avatar?': type('string').describe('The URL of an image to display as the message avatar.'),
        'emoji?': type('string').describe('An emoji to display as the message avatar.'),
        roomId: type('string | string[]').describe(
          'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
        ),
        'text?': type('string').describe('The message text to send.'),
        'parseUrls?': type('boolean').describe(
          'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
        ),
        'attachments?': type(
          type({
            'audio_url?': type('string').describe(
              "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
            ),
            'author_icon?': type('string').describe(
              "Displays a tiny icon to the left of the author's name.",
            ),
            'author_link?': type('string').describe(
              "Providing this makes the author's name clickable and points to the provided link.",
            ),
            'author_name?': type('string').describe('Name of the author.'),
            'collapsed?': type('boolean').describe(
              'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
            ),
            'color?': type('string').describe(
              "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
            ),
            'fields?': type(
              type({
                'short?': type('boolean').describe('Whether this field should be a short field.'),
                title: type('string').describe('The title of this field.'),
                value: type('string').describe(
                  'The value of this field, displayed underneath the title value.',
                ),
              }),
            ).array(),
            'image_url?': type('string').describe(
              'The URL of the image to display in the attachment.',
            ),
            'message_link?': type('string').describe(
              'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
            ),
            'text?': type('string').describe('The text to display in the attachment.'),
            'thumb_url?': type('string').describe(
              'The URL of a thumbnail image to display to the left of the attachment text.',
            ),
            'title?': type('string').describe(
              'Title to display for this attachment, displays under the author.',
            ),
            'title_link?': type('string').describe(
              'Providing this makes the title clickable, pointing to this link.',
            ),
            'title_link_download?': type('boolean').describe(
              'When this is true, a download icon appears and clicking this saves the link to file.',
            ),
            'ts?': type('string').describe('Displays the time next to the text portion.'),
            'video_url?': type('string').describe(
              "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
            ),
          }),
        ).array(),
        'tmid?': type('string').describe(
          'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
        ),
        'customFields?': type({}).describe(
          "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
        ),
      }),
    ).or(
      type({
        'alias?': type('string').describe(
          'The name to display on the message instead of your name. Your username is still displayed.',
        ),
        'avatar?': type('string').describe('The URL of an image to display as the message avatar.'),
        channel: type('string | string[]').describe(
          'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
        ),
        'emoji?': type('string').describe('An emoji to display as the message avatar.'),
        'text?': type('string').describe('The message text to send.'),
        'parseUrls?': type('boolean').describe(
          'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
        ),
        'attachments?': type(
          type({
            'audio_url?': type('string').describe(
              "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
            ),
            'author_icon?': type('string').describe(
              "Displays a tiny icon to the left of the author's name.",
            ),
            'author_link?': type('string').describe(
              "Providing this makes the author's name clickable and points to the provided link.",
            ),
            'author_name?': type('string').describe('Name of the author.'),
            'collapsed?': type('boolean').describe(
              'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
            ),
            'color?': type('string').describe(
              "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
            ),
            'fields?': type(
              type({
                'short?': type('boolean').describe('Whether this field should be a short field.'),
                title: type('string').describe('The title of this field.'),
                value: type('string').describe(
                  'The value of this field, displayed underneath the title value.',
                ),
              }),
            ).array(),
            'image_url?': type('string').describe(
              'The URL of the image to display in the attachment.',
            ),
            'message_link?': type('string').describe(
              'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
            ),
            'text?': type('string').describe('The text to display in the attachment.'),
            'thumb_url?': type('string').describe(
              'The URL of a thumbnail image to display to the left of the attachment text.',
            ),
            'title?': type('string').describe(
              'Title to display for this attachment, displays under the author.',
            ),
            'title_link?': type('string').describe(
              'Providing this makes the title clickable, pointing to this link.',
            ),
            'title_link_download?': type('boolean').describe(
              'When this is true, a download icon appears and clicking this saves the link to file.',
            ),
            'ts?': type('string').describe('Displays the time next to the text portion.'),
            'video_url?': type('string').describe(
              "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
            ),
          }),
        ).array(),
        'customFields?': type({}).describe(
          "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'ts?': 'number.integer',
      'channel?': 'string',
      'message?': type({
        'alias?': 'string',
        'msg?': 'string',
        'attachments?': type(type({})).array(),
        'parseUrls?': 'boolean',
        'groupable?': 'boolean',
        'emoji?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'rid?': 'string',
        '_id?': 'string',
        '_updatedAt?': 'string',
        'md?': type(type({})).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'urls?': type(type({})).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatSearchHandler = defineHandler({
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
      roomId: 'string',
      searchText: 'string',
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
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          '_updatedAt?': 'string',
          'score?': 'number',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChatSendMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      message: type({
        't?': type('string').describe(
          'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
        ),
        rid: type('string').describe('The room ID where the message is to be sent.'),
        'msg?': type('string').describe('The message text to send.'),
        'alias?': type('string').describe(
          'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
        ),
        'emoji?': type('string').describe('An emoji to display as the message avatar.'),
        'avatar?': type('string').describe(
          'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
        ),
        'attachments?': type(
          type({
            'audio_url?': type('string').describe(
              "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
            ),
            'author_icon?': type('string').describe(
              "Displays a tiny icon to the left of the author's name.",
            ),
            'author_link?': type('string').describe(
              'Providing this makes the author name clickable and points to this link.',
            ),
            'author_name?': type('string').describe('Name of the author.'),
            'collapsed?': type('boolean').describe(
              'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
            ),
            'color?': type('string').describe(
              "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
            ),
            'fields?': type(
              type({
                'short?': type('boolean').describe('Whether this field should be a short field.'),
                title: type('string').describe('The title of this field.'),
                value: type('string').describe(
                  'The value of this field, displayed underneath the title value.',
                ),
              }),
            ).array(),
            'image_url?': type('string').describe(
              'The URL of the image to display in the attachment.',
            ),
            'message_link?': type('string').describe(
              'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
            ),
            'text?': type('string').describe('The text to display in the attachment.'),
            'thumb_url?': type('string').describe(
              'The URL of a thumbnail image to display to the left of the attachment text.',
            ),
            'title?': type('string').describe(
              'Title to display for this attachment, displays under the author.',
            ),
            'title_link?': type('string').describe(
              'Providing this makes the title clickable, pointing to this link.',
            ),
            'title_link_download?': type('boolean').describe(
              'When this is true, a download icon appears and clicking this saves the link to file.',
            ),
            'ts?': type('string').describe('Displays the time next to the text portion.'),
            'video_url?': type('string').describe(
              "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
            ),
          }),
        )
          .array()
          .describe('An array of attachment objects with the following properties.'),
        'tmid?': type('string').describe('The ID of the message to reply to in a thread.'),
        'tshow?': type('boolean').describe(
          'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
        ),
        'blocks?': type(
          type({
            'type?': 'string',
            'text?': type({ 'type?': 'string', 'text?': 'string' }),
            'fields?': type(type({ 'type?': 'string', 'text?': 'string' })).array(),
          }),
        )
          .array()
          .describe(
            "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
          ),
        'customFields?': type({}).describe(
          "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
        ),
        '_id?': type('string').describe(
          "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
        ),
        'location?': type({}).describe(
          "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
        ),
        'groupable?': type('boolean').describe(
          "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
        ),
        'parseUrls?': type('boolean').describe(
          'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
        ),
        'text?': type('string').describe(
          'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
        ),
        'e2e?': type('string').describe(
          'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
        ),
        'e2eMentions?': type({}).describe(
          'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
        ),
        'content?': type({}).describe(
          'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
        ),
      }).describe(
        'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
      ),
      'previewUrls?': type('string[]').describe('The URLs in `msg` to preview.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type({
        'rid?': 'string',
        'msg?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'md?': type(type({})).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'urls?': type(type({})).array(),
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ChatStarMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ messageId: type('string').describe('The message ID to star.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ChatUnStarMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ messageId: type('string').describe('The message ID to unstar.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1ChatSyncThreadsListHandler = defineHandler({
  query: {
    '~standard': type({ 'sort?': 'unknown', rid: 'string', updatedSince: 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'threads?': type({
        'update?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'replies?': 'string[]',
            'tcount?': 'number.integer',
            'tlm?': 'string',
          }),
        ).array(),
        'remove?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'replies?': 'string[]',
            'tcount?': 'number.integer',
            'tlm?': 'string',
            '_deletedAt?': 'string',
            '__collection__?': 'string',
          }),
        ).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatSyncThreadMessagesHandler = defineHandler({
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
      updatedSince: 'string',
      tmid: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'messages?': type({
        'update?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'tmid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
          }),
        ).array(),
        'remove?': type(type({})).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatSyncMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lastUpdate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'fromTs?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'next?': 'string',
      'previous?': 'string',
      'type?': "'UPDATED' | 'DELETED'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({
        'updated?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'msg?': 'string',
            'ts?': 'string',
            '_updatedAt?': 'string',
            'alias?': 'string',
            'token?': 'string',
            'unread?': 'boolean',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
            't?': 'string',
            'groupable?': 'boolean',
          }),
        ).array(),
        'deleted?': type(
          type({
            _id: 'string',
            _deletedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          }),
        ).array(),
        'cursor?': type({ 'next?': 'string | null', 'previous?': 'string | null' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ChatGetURLPreviewHandler = defineHandler({
  query: { '~standard': type({ roomId: 'string', url: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'urlPreview?': type({
        'url?': 'string',
        'meta?': type({}),
        'headers?': type({ 'contentLength?': 'string', 'contentType?': 'string' }),
        'ignoreParse?': 'boolean',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ImBlockUserHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The direct message room ID.'),
      block: type('boolean').describe(
        'Set to `true` to block the other user, or `false` to unblock them.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1DmCloseHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type({ roomId: type('string').describe('The room ID.') })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1DmCountersHandler = defineHandler({
  query: { '~standard': type({ roomId: 'string', 'userId?': 'string' })['~standard'] },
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

export const postApiV1DmCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        username: type('string').describe(
          'The username of the user to open a direct message session.',
        ),
        'excludeSelf?': type('boolean').describe(
          'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
        ),
      }),
    ).or(
      type({
        usernames: type('string').describe(
          'Comma-separated list of usernames to open a multiple direct message session.',
        ),
        'excludeSelf?': type('boolean').describe(
          'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'room?': type({
        '_id?': 'string',
        't?': 'string',
        'rid?': 'string',
        'usernames?': 'string[]',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1DmDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        roomId: type('string').describe(
          "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
        ),
      }),
    ).or(type({ username: type('string').describe('The username of the user in the DM.') }))[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1DmFilesHandler = defineHandler({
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
      'typeGroup?': 'string',
      'name?': 'string',
      'roomId?': 'string',
      'username?': 'string',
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

export const getApiV1DmHistoryHandler = defineHandler({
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
      'latest?': 'string',
      'oldest?': 'string',
      'inclusive?': 'string',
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

export const getApiV1DmListEveryoneHandler = defineHandler({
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
      'ims?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'usernames?': 'string[]',
          'usersCount?': 'number.integer',
          'msgs?': 'number.integer',
          'ts?': 'string',
          'uids?': 'string[]',
          'default?': 'boolean',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          '_USERNAMES?': 'string[]',
          'lastMessage?': type({
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_id?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({ 'url?': 'string', 'meta?': type({}) })).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(
                  type({
                    'type?': 'string',
                    'value?': type(
                      type({
                        'type?': 'string',
                        'value?': 'string',
                        'src?': type({ 'type?': 'string', 'value?': 'string' }),
                        'label?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
                      }),
                    ).array(),
                  }),
                ).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1DmListHandler = defineHandler({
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
      'ims?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'usernames?': 'string[]',
          'usersCount?': 'number.integer',
          'msgs?': 'number.integer',
          'ts?': 'string',
          'uids?': 'string[]',
          'encrypted?': 'boolean',
          'default?': 'boolean',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          '_USERNAMES?': 'string[]',
          'e2eKeyId?': 'string',
          'lastMessage?': type({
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
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
          'topic?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1DmMembersHandler = defineHandler({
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
      'roomId?': 'string',
      'username?': 'string',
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
          'name?': 'string',
          'utcOffset?': 'number.integer',
          'statusText?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1DmMessagesHandler = defineHandler({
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
      'roomId?': 'string',
      'username?': 'string',
      'mentionIds?': 'string',
      'starredIds?': 'string',
      'pinned?': 'string',
      'sort?': 'unknown',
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
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1DmMessagesOthersHandler = defineHandler({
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

export const postApiV1DmOpenHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: { '~standard': type({ roomId: type('string').describe('The room ID.') })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1DmSetTopicHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('The room ID of the direct message.'),
      topic: type('string').describe('The topic of the DM.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'topic?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1AutotranslateGetProviderUiMetadataHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'providers?': type({
        '[string]': type({
          'name?': type('string').describe('The provider name.'),
          'displayName?': type('string').describe('The provider name to display in the UI.'),
        }),
      }).describe('The registered providers, keyed by provider name.'),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1AutotranslateGetSupportedLanguagesHandler = defineHandler({
  query: { '~standard': type({ targetLanguage: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'languages?': type(
        type({ 'name?': 'string', 'supports_formality?': 'boolean', 'language?': 'string' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1AutotranslateSaveSettingsHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe("The room's id to apply setting."),
      field: type('string').describe("The setting to apply to user's subscription."),
      value: type('boolean').describe(
        'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
      ),
      'defaultLanguage?': type('string').describe('The default language.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1AutotranslateTranslateMessageHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      messageId: type('string').describe("The message's id to be translated."),
      'targetLanguage?': type('string').describe(
        'The target language that the message will be translated.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'translations?': type({ 'en?': 'string' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})
