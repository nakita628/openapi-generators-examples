import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1EmojiCustomAll: t.procedure
    .input(type({ 'name?': 'string', 'offset?': 'number.integer', 'count?': 'number.integer' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmojiCustomCreate: t.procedure.output(type({ 'success?': 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1EmojiCustomDelete: t.procedure
    .input(type({ emojiId: type('string').describe('Enter the emoji ID to delete.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EmojiCustomList: t.procedure
    .input(type({ 'updatedSince?': 'string', '_updatedAt?': 'string', '_id?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EmojiCustomUpdate: t.procedure.output(type({ 'success?': 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CustomSoundsList: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'name?': 'string',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsCreate: t.procedure
    .output(type({ 'sound?': type({ '_id?': 'string' }), 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsUpdate: t.procedure.output(type({ 'success?': 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CustomUserStatusList: t.procedure
    .input(
      type({
        'name?': 'string',
        '_id?': 'string',
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': 'unknown',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomUserStatusCreate: t.procedure
    .input(
      type({
        name: type('string').describe('The name of the custom status.'),
        statusType: type('string').describe(
          'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
        ),
      }),
    )
    .output(
      type({
        'customUserStatus?': type({
          '_id?': 'string',
          'name?': 'string',
          'statusType?': 'string',
          '_updatedAt?': 'string',
        }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomUserStatusUpdate: t.procedure
    .input(
      type({
        _id: type('string').describe('The `_id` of the custom status.'),
        name: type('string').describe('The updated name of the custom status.'),
        statusType: type('string').describe('The updated `statusType` of the custom status'),
      }),
    )
    .output(
      type({
        'customUserStatus?': type({
          '_id?': 'string',
          'name?': 'string',
          'statusType?': 'string',
          '_updatedAt?': 'string',
        }),
        'success?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomUserStatusDelete: t.procedure
    .input(type({ customUserStatusId: type('string').describe('The `_id` of the custom status') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AssetsSetAsset: t.procedure.output(type({ 'success?': 'boolean' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AssetsUnsetAsset: t.procedure
    .input(
      type({
        assetName: type('string').describe(
          'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
        ),
        'refreshAllClients?': type('boolean').describe(
          'Set to true if all clients must be refreshed to immediately apply the changes.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CustomSoundsDelete: t.procedure
    .input(
      type({
        _id: type('string').describe(
          'The ID of the custom sound to delete. Must be at least one character long.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomSoundsGetOne: t.procedure
    .input(type({ _id: 'string' }))
    .output(
      type({
        'success?': 'boolean',
        'sound?': type({
          '_id?': 'string',
          'name?': 'string',
          'extension?': 'string',
          '_updatedAt?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
