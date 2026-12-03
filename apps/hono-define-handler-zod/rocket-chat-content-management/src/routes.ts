import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const CountParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const SortParamsSchema = z.any()
export const AuthTokenParamsSchema = z.string()
export const UserIdParamsSchema = z.string()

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

export const getApiV1EmojiCustomAllHandler = defineHandler({
  query: z.object({
    name: z
      .string()
      .meta({ examples: ['emoji-one'] })
      .exactOptional(),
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
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    emojis: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          aliases: z.array(z.string()).exactOptional(),
          extension: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1EmojiCustomCreateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  form: z.object({
    emoji: z.file().meta({ description: 'The image file to use as the new custom emoji.' }),
    name: z
      .string()
      .meta({ description: 'The name of the new custom emoji.', examples: ['grinning_cat'] }),
    aliases: z
      .string()
      .meta({
        description:
          'The alias of the new custom emoji. You can enter more than one alias as comma-separated values.',
        examples: ['happy_cat,smiley_cat'],
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1EmojiCustomDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({ emojiId: z.string().meta({ description: 'Enter the emoji ID to delete.' }) }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1EmojiCustomListHandler = defineHandler({
  query: z.object({
    updatedSince: z.string().exactOptional(),
    _updatedAt: z.string().exactOptional(),
    _id: z.string().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    emojis: z
      .object({
        update: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              aliases: z.array(z.object({})).exactOptional(),
              extension: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        remove: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              aliases: z.array(z.object({})).exactOptional(),
              extension: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1EmojiCustomUpdateHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  form: z.object({
    emoji: z
      .string()
      .meta({ description: 'Upload the emoji file that you want to update as form-data.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Enter the name of the emoji that you want to update.',
        examples: ['my-custom-emoji'],
      }),
    _id: z
      .string()
      .meta({ description: 'Enter the emoji ID to be updated.', examples: ['AG7DSB2H32YHS'] }),
    aliases: z
      .string()
      .meta({
        description:
          'The alias of the custom emoji. You can enter more than one alias as comma-separated values.',
        examples: ['emoji-alias'],
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1CustomSoundsListHandler = defineHandler({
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
    name: z.string().exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    sounds: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          extension: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1CustomSoundsCreateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  form: z.object({
    sound: z
      .file()
      .meta({
        description:
          'The audio file to upload. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
      }),
    name: z
      .string()
      .meta({
        description:
          'The display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
        examples: ['doremi'],
      }),
  }),
  response: z.object({
    sound: z.object({ _id: z.string().exactOptional() }).exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1CustomSoundsUpdateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  form: z.object({
    _id: z
      .string()
      .meta({
        description: 'The ID of the custom sound to update.',
        examples: ['65462caea2f73c7460e18f83'],
      }),
    name: z
      .string()
      .meta({
        description:
          'The updated display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
        examples: ['doremi-v2'],
      }),
    sound: z
      .file()
      .meta({
        description:
          'Optional. A new audio file to replace the existing one. If omitted, the current file is kept. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1CustomUserStatusListHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    _id: z.string().exactOptional(),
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
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    statuses: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          name: z.string().exactOptional(),
          statusType: z.string().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1CustomUserStatusCreateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    name: z.string().meta({ description: 'The name of the custom status.' }),
    statusType: z
      .string()
      .meta({
        description:
          'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
      }),
  }),
  response: z.object({
    customUserStatus: z
      .object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        statusType: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1CustomUserStatusUpdateHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    _id: z.string().meta({ description: 'The `_id` of the custom status.' }),
    name: z.string().meta({ description: 'The updated name of the custom status.' }),
    statusType: z.string().meta({ description: 'The updated `statusType` of the custom status' }),
  }),
  response: z.object({
    customUserStatus: z
      .object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        statusType: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1CustomUserStatusDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    customUserStatusId: z.string().meta({ description: 'The `_id` of the custom status' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1AssetsSetAssetHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  form: z.object({
    asset: z.string().meta({ description: 'Upload the file as form-data.' }),
    assetName: z
      .string()
      .meta({
        description:
          'Type of asset to upload. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
        examples: ['logo'],
      }),
    refreshAllClients: z
      .stringbool()
      .meta({
        description:
          'Set to true if all clients must be refreshed to immediately apply the changes.',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1AssetsUnsetAssetHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    assetName: z
      .string()
      .meta({
        description:
          'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
      }),
    refreshAllClients: z
      .boolean()
      .meta({
        description:
          'Set to true if all clients must be refreshed to immediately apply the changes.',
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1CustomSoundsDeleteHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  json: z.object({
    _id: z
      .string()
      .meta({
        description: 'The ID of the custom sound to delete. Must be at least one character long.',
        examples: ['65462caea2f73c7460e18f83'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1CustomSoundsGetOneHandler = defineHandler({
  query: z.object({ _id: z.string() }),
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.object({
    success: z.boolean().exactOptional(),
    sound: z
      .object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        extension: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
})
