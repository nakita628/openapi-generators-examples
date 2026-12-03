import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const CountParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const SortParamsSchema = Schema.Unknown
export const AuthTokenParamsSchema = Schema.String
export const UserIdParamsSchema = Schema.String

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const getApiV1EmojiCustomAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['emoji-one'] })),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      emojis: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            aliases: Schema.optionalKey(Schema.Array(Schema.String)),
            extension: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1EmojiCustomCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      emoji: Schema.instanceOf(File).annotate({
        description: 'The image file to use as the new custom emoji.',
      }),
      name: Schema.String.annotate({
        description: 'The name of the new custom emoji.',
        jsonSchemaExamples: ['grinning_cat'],
      }),
      aliases: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The alias of the new custom emoji. You can enter more than one alias as comma-separated values.',
          jsonSchemaExamples: ['happy_cat,smiley_cat'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1EmojiCustomDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      emojiId: Schema.String.annotate({ description: 'Enter the emoji ID to delete.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1EmojiCustomListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedSince: Schema.optionalKey(Schema.String),
      _updatedAt: Schema.optionalKey(Schema.String),
      _id: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      emojis: Schema.optionalKey(
        Schema.Struct({
          update: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                aliases: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                extension: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          remove: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                aliases: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                extension: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1EmojiCustomUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      emoji: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Upload the emoji file that you want to update as form-data.',
        }),
      ),
      name: Schema.String.annotate({
        description: 'Enter the name of the emoji that you want to update.',
        jsonSchemaExamples: ['my-custom-emoji'],
      }),
      _id: Schema.String.annotate({
        description: 'Enter the emoji ID to be updated.',
        jsonSchemaExamples: ['AG7DSB2H32YHS'],
      }),
      aliases: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The alias of the custom emoji. You can enter more than one alias as comma-separated values.',
          jsonSchemaExamples: ['emoji-alias'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1CustomSoundsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      name: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sounds: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            extension: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1CustomSoundsCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      sound: Schema.instanceOf(File).annotate({
        description:
          'The audio file to upload. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
      }),
      name: Schema.String.annotate({
        description:
          'The display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
        jsonSchemaExamples: ['doremi'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sound: Schema.optionalKey(Schema.Struct({ _id: Schema.optionalKey(Schema.String) })),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1CustomSoundsUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.String.annotate({
        description: 'The ID of the custom sound to update.',
        jsonSchemaExamples: ['65462caea2f73c7460e18f83'],
      }),
      name: Schema.String.annotate({
        description:
          'The updated display name of the custom sound. Must be at least one character long and must not contain colons, whitespace, or the characters `,`, `>`, `<`, `&`, `"`, `\'`, `/`, `\\`, `(`, or `)`.',
        jsonSchemaExamples: ['doremi-v2'],
      }),
      sound: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            'Optional. A new audio file to replace the existing one. If omitted, the current file is kept. Allowed MIME types are `audio/mpeg`, `audio/mp3`, `audio/wav`, and `audio/x-wav`. Maximum size is `5 MB` (5242880 bytes).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1CustomUserStatusListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      _id: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      statuses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            _id: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            statusType: Schema.optionalKey(Schema.String),
            _updatedAt: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1CustomUserStatusCreateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the custom status.' }),
      statusType: Schema.String.annotate({
        description:
          'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      customUserStatus: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          statusType: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1CustomUserStatusUpdateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.String.annotate({ description: 'The `_id` of the custom status.' }),
      name: Schema.String.annotate({ description: 'The updated name of the custom status.' }),
      statusType: Schema.String.annotate({
        description: 'The updated `statusType` of the custom status',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      customUserStatus: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          statusType: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
      success: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postApiV1CustomUserStatusDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      customUserStatusId: Schema.String.annotate({ description: 'The `_id` of the custom status' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1AssetsSetAssetHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset: Schema.String.annotate({ description: 'Upload the file as form-data.' }),
      assetName: Schema.String.annotate({
        description:
          'Type of asset to upload. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
        jsonSchemaExamples: ['logo'],
      }),
      refreshAllClients: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'Set to true if all clients must be refreshed to immediately apply the changes.',
            jsonSchemaExamples: [true],
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1AssetsUnsetAssetHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetName: Schema.String.annotate({
        description:
          'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
      }),
      refreshAllClients: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Set to true if all clients must be refreshed to immediately apply the changes.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1CustomSoundsDeleteHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      _id: Schema.String.annotate({
        description: 'The ID of the custom sound to delete. Must be at least one character long.',
        jsonSchemaExamples: ['65462caea2f73c7460e18f83'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getApiV1CustomSoundsGetOneHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ _id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      sound: Schema.optionalKey(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          extension: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})
