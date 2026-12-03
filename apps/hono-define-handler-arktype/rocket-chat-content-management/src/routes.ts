import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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

export const getApiV1EmojiCustomAllHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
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
      'emojis?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'aliases?': 'string[]',
          'extension?': 'string',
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

export const postApiV1EmojiCustomCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  form: {
    '~standard': type({
      emoji: type('File').describe('The image file to use as the new custom emoji.'),
      name: type('string').describe('The name of the new custom emoji.'),
      'aliases?': type('string').describe(
        'The alias of the new custom emoji. You can enter more than one alias as comma-separated values.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1EmojiCustomDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ emojiId: type('string').describe('Enter the emoji ID to delete.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1EmojiCustomListHandler = defineHandler({
  query: {
    '~standard': type({ 'updatedSince?': 'string', '_updatedAt?': 'string', '_id?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'emojis?': type({
        'update?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'aliases?': type(type({})).array(),
            'extension?': 'string',
            '_updatedAt?': 'string',
          }),
        ).array(),
        'remove?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'aliases?': type(type({})).array(),
            'extension?': 'string',
            '_updatedAt?': 'string',
          }),
        ).array(),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1EmojiCustomUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'emoji?': type('string').describe(
        'Upload the emoji file that you want to update as form-data.',
      ),
      name: type('string').describe('Enter the name of the emoji that you want to update.'),
      _id: type('string').describe('Enter the emoji ID to be updated.'),
      'aliases?': type('string').describe(
        'The alias of the custom emoji. You can enter more than one alias as comma-separated values.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1CustomSoundsListHandler = defineHandler({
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
      'name?': 'string',
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'sounds?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'extension?': 'string',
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

export const postApiV1CustomSoundsCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  form: {
    '~standard': type({
      sound: type('File').describe(
        'The audio file to upload. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
      ),
      name: type('string').describe(
        'The display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'sound?': type({ '_id?': 'string' }), 'success?': 'boolean' })['~standard'],
  },
})

export const postApiV1CustomSoundsUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  form: {
    '~standard': type({
      _id: type('string').describe('The ID of the custom sound to update.'),
      name: type('string').describe(
        'The updated display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
      ),
      'sound?': type('File').describe(
        'Optional. A new audio file to replace the existing one. If omitted, the current file is kept. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1CustomUserStatusListHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      '_id?': 'string',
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
      'statuses?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'statusType?': 'string',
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

export const postApiV1CustomUserStatusCreateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the custom status.'),
      statusType: type('string').describe(
        'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'customUserStatus?': type({
        '_id?': 'string',
        'name?': 'string',
        'statusType?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1CustomUserStatusUpdateHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      _id: type('string').describe('The `_id` of the custom status.'),
      name: type('string').describe('The updated name of the custom status.'),
      statusType: type('string').describe('The updated `statusType` of the custom status'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'customUserStatus?': type({
        '_id?': 'string',
        'name?': 'string',
        'statusType?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1CustomUserStatusDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      customUserStatusId: type('string').describe('The `_id` of the custom status'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1AssetsSetAssetHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  form: {
    '~standard': type({
      asset: type('string').describe('Upload the file as form-data.'),
      assetName: type('string').describe(
        'Type of asset to upload. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
      ),
      'refreshAllClients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Set to true if all clients must be refreshed to immediately apply the changes.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1AssetsUnsetAssetHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      assetName: type('string').describe(
        'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
      ),
      'refreshAllClients?': type('boolean').describe(
        'Set to true if all clients must be refreshed to immediately apply the changes.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1CustomSoundsDeleteHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      _id: type('string').describe(
        'The ID of the custom sound to delete. Must be at least one character long.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1CustomSoundsGetOneHandler = defineHandler({
  query: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'success?': 'boolean',
      'sound?': type({
        '_id?': 'string',
        'name?': 'string',
        'extension?': 'string',
        '_updatedAt?': 'string',
      }),
    })['~standard'],
  },
})
