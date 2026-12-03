import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  CreatePlaylistDtoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  PlaylistCreationResultSchema,
  PlaylistDtoSchema,
  PlaylistUserPermissionsSchema,
  UpdatePlaylistDtoSchema,
  UpdatePlaylistUserDtoSchema,
} from '../components'

const t = initTRPC.create()

export const PlaylistsRouter = t.router({
  getPlaylistsItemIdInstantMix: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'userId?': 'string.uuid',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(ItemFieldsSchema).array(),
        'enableImages?': 'boolean',
        'enableUserData?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylists: t.procedure
    .input(
      type({
        'name?': 'string',
        'ids?': 'string.uuid[]',
        'userId?': 'string.uuid',
        'mediaType?': MediaTypeSchema,
        body: CreatePlaylistDtoSchema.describe('Create new playlist dto.'),
      }),
    )
    .output(PlaylistCreationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistId: t.procedure
    .input(type({ playlistId: 'string.uuid' }))
    .output(PlaylistDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistId: t.procedure
    .input(
      type({
        playlistId: 'string.uuid',
        body: UpdatePlaylistDtoSchema.describe(
          'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdItems: t.procedure
    .input(
      type({
        playlistId: 'string.uuid',
        'userId?': 'string.uuid',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(ItemFieldsSchema).array(),
        'enableImages?': 'boolean',
        'enableUserData?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItems: t.procedure
    .input(
      type({
        playlistId: 'string.uuid',
        'ids?': 'string.uuid[]',
        'position?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'string.uuid',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistIdItems: t.procedure
    .input(type({ playlistId: 'string', 'entryIds?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItemsItemIdMoveNewIndex: t.procedure
    .input(
      type({
        playlistId: 'string',
        itemId: 'string',
        newIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdUsers: t.procedure
    .input(type({ playlistId: 'string.uuid' }))
    .output(type(PlaylistUserPermissionsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdUsersUserId: t.procedure
    .input(type({ playlistId: 'string.uuid', userId: 'string.uuid' }))
    .output(PlaylistUserPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdUsersUserId: t.procedure
    .input(
      type({
        playlistId: 'string.uuid',
        userId: 'string.uuid',
        body: UpdatePlaylistUserDtoSchema.describe(
          'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistIdUsersUserId: t.procedure
    .input(type({ playlistId: 'string.uuid', userId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
