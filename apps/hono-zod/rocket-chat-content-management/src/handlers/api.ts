import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/emoji-custom.all',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({ examples: ['emoji-one'] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emoji-custom.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emoji-custom.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ emojiId: z.string().meta({ description: 'Enter the emoji ID to delete.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/emoji-custom.list',
    sValidator(
      'query',
      z.object({
        updatedSince: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        _id: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/emoji-custom.update',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/custom-sounds.list',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-sounds.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-sounds.update',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/custom-user-status.list',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        _id: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-user-status.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the custom status.' }),
        statusType: z
          .string()
          .meta({
            description:
              'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-user-status.update',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        _id: z.string().meta({ description: 'The `_id` of the custom status.' }),
        name: z.string().meta({ description: 'The updated name of the custom status.' }),
        statusType: z
          .string()
          .meta({ description: 'The updated `statusType` of the custom status' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-user-status.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        customUserStatusId: z.string().meta({ description: 'The `_id` of the custom status' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/assets.setAsset',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/assets.unsetAsset',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/custom-sounds.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        _id: z
          .string()
          .meta({
            description:
              'The ID of the custom sound to delete. Must be at least one character long.',
            examples: ['65462caea2f73c7460e18f83'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/custom-sounds.getOne',
    sValidator('query', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
