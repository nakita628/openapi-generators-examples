import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  PlaylistCreationResultSchema,
} from '../components'

const t = initTRPC.create()

export const PlaylistsRouter = t.router({
  postPlaylists: t.procedure
    .input(
      type({
        'name?': type('string | null').describe('The playlist name.'),
        'ids?': type('string.uuid[] | null').describe('The item ids.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'mediaType?': type('string | null').describe('The media type.'),
        'Ids?': type('string.uuid[] | null').describe(
          'Gets or sets item ids to add to the playlist.',
        ),
        'MediaType?': type('string | null').describe('Gets or sets the media type.'),
        'Name?': type('string | null').describe('Gets or sets the name of the new playlist.'),
        'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
      }),
    )
    .output(PlaylistCreationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsIdInstantMix: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdItems: t.procedure
    .input(
      type({
        playlistId: type('string.uuid').describe('The playlist id.'),
        userId: type('string.uuid').describe('User id.'),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItems: t.procedure
    .input(
      type({
        playlistId: type('string.uuid').describe('The playlist id.'),
        'ids?': type('string.uuid[] | null').describe('Item id, comma delimited.'),
        'userId?': type('string.uuid | null').describe('The userId.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistIdItems: t.procedure
    .input(
      type({
        playlistId: type('string').describe('The playlist id.'),
        'entryIds?': type('string[] | null').describe('The item ids, comma delimited.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItemsItemIdMoveNewIndex: t.procedure
    .input(
      type({
        playlistId: type('string').describe('The playlist id.'),
        itemId: type('string').describe('The item id.'),
        newIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The new index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
