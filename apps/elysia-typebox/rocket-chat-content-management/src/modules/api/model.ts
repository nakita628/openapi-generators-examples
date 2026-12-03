import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1EmojiCustomAllQuery: t.Object({
    name: t.Optional(t.String({ example: 'emoji-one' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1EmojiCustomAllHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1EmojiCustomAllResponse200: t.Object({
    emojis: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          aliases: t.Optional(t.Array(t.String())),
          extension: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EmojiCustomAllResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1EmojiCustomCreateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1EmojiCustomCreateBody: t.Form({
    emoji: t.File({ description: 'The image file to use as the new custom emoji.' }),
    name: t.String({ example: 'grinning_cat', description: 'The name of the new custom emoji.' }),
    aliases: t.Optional(
      t.String({
        example: 'happy_cat,smiley_cat',
        description:
          'The alias of the new custom emoji. You can enter more than one alias as comma-separated values.',
      }),
    ),
  }),
  postApiV1EmojiCustomCreateResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1EmojiCustomCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1EmojiCustomCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1EmojiCustomDeleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1EmojiCustomDeleteBody: t.Object({
    emojiId: t.String({ description: 'Enter the emoji ID to delete.' }),
  }),
  postApiV1EmojiCustomDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1EmojiCustomDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1EmojiCustomDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EmojiCustomListQuery: t.Object({
    updatedSince: t.Optional(t.String()),
    _updatedAt: t.Optional(t.String()),
    _id: t.Optional(t.String()),
  }),
  getApiV1EmojiCustomListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1EmojiCustomListResponse200: t.Object({
    emojis: t.Optional(
      t.Object({
        update: t.Optional(
          t.Array(
            t.Object({
              _id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              aliases: t.Optional(t.Array(t.Object({}))),
              extension: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
            }),
          ),
        ),
        remove: t.Optional(
          t.Array(
            t.Object({
              _id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              aliases: t.Optional(t.Array(t.Object({}))),
              extension: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
            }),
          ),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EmojiCustomListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1EmojiCustomUpdateHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1EmojiCustomUpdateBody: t.Form({
    emoji: t.Optional(
      t.String({ description: 'Upload the emoji file that you want to update as form-data.' }),
    ),
    name: t.String({
      example: 'my-custom-emoji',
      description: 'Enter the name of the emoji that you want to update.',
    }),
    _id: t.String({ example: 'AG7DSB2H32YHS', description: 'Enter the emoji ID to be updated.' }),
    aliases: t.Optional(
      t.String({
        example: 'emoji-alias',
        description:
          'The alias of the custom emoji. You can enter more than one alias as comma-separated values.',
      }),
    ),
  }),
  postApiV1EmojiCustomUpdateResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1EmojiCustomUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1EmojiCustomUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CustomSoundsListQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1CustomSoundsListHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1CustomSoundsListResponse200: t.Object({
    sounds: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          extension: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CustomSoundsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomSoundsCreateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CustomSoundsCreateBody: t.Form({
    sound: t.File({
      description:
        'The audio file to upload. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
    }),
    name: t.String({
      example: 'doremi',
      description:
        'The display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
    }),
  }),
  postApiV1CustomSoundsCreateResponse200: t.Object({
    sound: t.Optional(t.Object({ _id: t.Optional(t.String()) })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1CustomSoundsCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CustomSoundsCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomSoundsCreateResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CustomSoundsUpdateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CustomSoundsUpdateBody: t.Form({
    _id: t.String({
      example: '65462caea2f73c7460e18f83',
      description: 'The ID of the custom sound to update.',
    }),
    name: t.String({
      example: 'doremi-v2',
      description:
        'The updated display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
    }),
    sound: t.Optional(
      t.File({
        description:
          'Optional. A new audio file to replace the existing one. If omitted, the current file is kept. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
      }),
    ),
  }),
  postApiV1CustomSoundsUpdateResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CustomSoundsUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CustomSoundsUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomSoundsUpdateResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CustomUserStatusListQuery: t.Object({
    name: t.Optional(t.String()),
    _id: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1CustomUserStatusListHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1CustomUserStatusListResponse200: t.Object({
    statuses: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          statusType: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CustomUserStatusListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomUserStatusCreateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CustomUserStatusCreateBody: t.Object({
    name: t.String({ description: 'The name of the custom status.' }),
    statusType: t.String({
      description:
        'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
    }),
  }),
  postApiV1CustomUserStatusCreateResponse200: t.Object({
    customUserStatus: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        statusType: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1CustomUserStatusCreateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1CustomUserStatusCreateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomUserStatusUpdateHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CustomUserStatusUpdateBody: t.Object({
    _id: t.String({ description: 'The `_id` of the custom status.' }),
    name: t.String({ description: 'The updated name of the custom status.' }),
    statusType: t.String({ description: 'The updated `statusType` of the custom status' }),
  }),
  postApiV1CustomUserStatusUpdateResponse200: t.Object({
    customUserStatus: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        statusType: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1CustomUserStatusUpdateResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomUserStatusUpdateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomUserStatusDeleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CustomUserStatusDeleteBody: t.Object({
    customUserStatusId: t.String({ description: 'The `_id` of the custom status' }),
  }),
  postApiV1CustomUserStatusDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CustomUserStatusDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomUserStatusDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AssetsSetAssetHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  postApiV1AssetsSetAssetBody: t.Form({
    asset: t.String({ description: 'Upload the file as form-data.' }),
    assetName: t.String({
      example: 'logo',
      description:
        'Type of asset to upload. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
    }),
    refreshAllClients: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Set to true if all clients must be refreshed to immediately apply the changes.',
      }),
    ),
  }),
  postApiV1AssetsSetAssetResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1AssetsSetAssetResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AssetsSetAssetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AssetsUnsetAssetHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1AssetsUnsetAssetBody: t.Object({
    assetName: t.String({
      description:
        'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
    }),
    refreshAllClients: t.Optional(
      t.Boolean({
        description:
          'Set to true if all clients must be refreshed to immediately apply the changes.',
      }),
    ),
  }),
  postApiV1AssetsUnsetAssetResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1AssetsUnsetAssetResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1AssetsUnsetAssetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomSoundsDeleteHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1CustomSoundsDeleteBody: t.Object({
    _id: t.String({
      example: '65462caea2f73c7460e18f83',
      description: 'The ID of the custom sound to delete. Must be at least one character long.',
    }),
  }),
  postApiV1CustomSoundsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CustomSoundsDeleteResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CustomSoundsDeleteResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CustomSoundsDeleteResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CustomSoundsGetOneQuery: t.Object({ _id: t.String() }),
  getApiV1CustomSoundsGetOneHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1CustomSoundsGetOneResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    sound: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        extension: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
  }),
  getApiV1CustomSoundsGetOneResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CustomSoundsGetOneResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CustomSoundsGetOneResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CustomSoundsGetOneResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
