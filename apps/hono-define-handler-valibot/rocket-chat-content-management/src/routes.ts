import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const CountParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const SortParamsSchema = v.any()
export const AuthTokenParamsSchema = v.string()
export const UserIdParamsSchema = v.string()

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean() })),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: v.partial(v.object({ success: v.boolean(), error: v.string() })),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const getApiV1EmojiCustomAllHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['emoji-one'] })),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      emojis: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            aliases: v.array(v.string()),
            extension: v.string(),
            _updatedAt: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1EmojiCustomCreateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  form: v.object({
    emoji: v.pipe(v.file(), v.description('The image file to use as the new custom emoji.')),
    name: v.pipe(
      v.string(),
      v.description('The name of the new custom emoji.'),
      v.metadata({ examples: ['grinning_cat'] }),
    ),
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The alias of the new custom emoji. You can enter more than one alias as comma-separated values.',
        ),
        v.metadata({ examples: ['happy_cat,smiley_cat'] }),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1EmojiCustomDeleteHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({ emojiId: v.pipe(v.string(), v.description('Enter the emoji ID to delete.')) }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1EmojiCustomListHandler = defineHandler({
  query: v.partial(v.object({ updatedSince: v.string(), _updatedAt: v.string(), _id: v.string() })),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      emojis: v.partial(
        v.object({
          update: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                aliases: v.array(v.object({})),
                extension: v.string(),
                _updatedAt: v.string(),
              }),
            ),
          ),
          remove: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                aliases: v.array(v.object({})),
                extension: v.string(),
                _updatedAt: v.string(),
              }),
            ),
          ),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1EmojiCustomUpdateHandler = defineHandler({
  header: v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() }),
  form: v.object({
    emoji: v.optional(
      v.pipe(
        v.string(),
        v.description('Upload the emoji file that you want to update as form-data.'),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Enter the name of the emoji that you want to update.'),
      v.metadata({ examples: ['my-custom-emoji'] }),
    ),
    _id: v.pipe(
      v.string(),
      v.description('Enter the emoji ID to be updated.'),
      v.metadata({ examples: ['AG7DSB2H32YHS'] }),
    ),
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The alias of the custom emoji. You can enter more than one alias as comma-separated values.',
        ),
        v.metadata({ examples: ['emoji-alias'] }),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1CustomSoundsListHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      name: v.string(),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      sounds: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            extension: v.string(),
            _updatedAt: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1CustomSoundsCreateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  form: v.object({
    sound: v.pipe(
      v.file(),
      v.description(
        'The audio file to upload. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
      ),
      v.metadata({ examples: ['doremi'] }),
    ),
  }),
  response: v.partial(
    v.object({ sound: v.partial(v.object({ _id: v.string() })), success: v.boolean() }),
  ),
})

export const postApiV1CustomSoundsUpdateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  form: v.object({
    _id: v.pipe(
      v.string(),
      v.description('The ID of the custom sound to update.'),
      v.metadata({ examples: ['65462caea2f73c7460e18f83'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The updated display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
      ),
      v.metadata({ examples: ['doremi-v2'] }),
    ),
    sound: v.optional(
      v.pipe(
        v.file(),
        v.description(
          'Optional. A new audio file to replace the existing one. If omitted, the current file is kept. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1CustomUserStatusListHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      _id: v.string(),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.any(),
    }),
  ),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      statuses: v.array(
        v.partial(
          v.object({
            _id: v.string(),
            name: v.string(),
            statusType: v.string(),
            _updatedAt: v.string(),
          }),
        ),
      ),
      count: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1CustomUserStatusCreateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    name: v.pipe(v.string(), v.description('The name of the custom status.')),
    statusType: v.pipe(
      v.string(),
      v.description(
        'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
      ),
    ),
  }),
  response: v.partial(
    v.object({
      customUserStatus: v.partial(
        v.object({
          _id: v.string(),
          name: v.string(),
          statusType: v.string(),
          _updatedAt: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1CustomUserStatusUpdateHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    _id: v.pipe(v.string(), v.description('The `_id` of the custom status.')),
    name: v.pipe(v.string(), v.description('The updated name of the custom status.')),
    statusType: v.pipe(v.string(), v.description('The updated `statusType` of the custom status')),
  }),
  response: v.partial(
    v.object({
      customUserStatus: v.partial(
        v.object({
          _id: v.string(),
          name: v.string(),
          statusType: v.string(),
          _updatedAt: v.string(),
        }),
      ),
      success: v.boolean(),
    }),
  ),
})

export const postApiV1CustomUserStatusDeleteHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    customUserStatusId: v.pipe(v.string(), v.description('The `_id` of the custom status')),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1AssetsSetAssetHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  form: v.object({
    asset: v.pipe(v.string(), v.description('Upload the file as form-data.')),
    assetName: v.pipe(
      v.string(),
      v.description(
        'Type of asset to upload. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
      ),
      v.metadata({ examples: ['logo'] }),
    ),
    refreshAllClients: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Set to true if all clients must be refreshed to immediately apply the changes.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1AssetsUnsetAssetHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    assetName: v.pipe(
      v.string(),
      v.description(
        'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
      ),
    ),
    refreshAllClients: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to true if all clients must be refreshed to immediately apply the changes.',
        ),
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const postApiV1CustomSoundsDeleteHandler = defineHandler({
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  json: v.object({
    _id: v.pipe(
      v.string(),
      v.description('The ID of the custom sound to delete. Must be at least one character long.'),
      v.metadata({ examples: ['65462caea2f73c7460e18f83'] }),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getApiV1CustomSoundsGetOneHandler = defineHandler({
  query: v.object({ _id: v.string() }),
  header: v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() }),
  response: v.partial(
    v.object({
      success: v.boolean(),
      sound: v.partial(
        v.object({
          _id: v.string(),
          name: v.string(),
          extension: v.string(),
          _updatedAt: v.string(),
        }),
      ),
    }),
  ),
})
