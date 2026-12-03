import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  MediaTypeSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const ArtistsRouter = t.router({
  getArtists: t.procedure
    .input(
      type({
        'minCommunityRating?': 'number',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchTerm?': 'string',
        'parentId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'excludeItemTypes?': type(BaseItemKindSchema).array(),
        'includeItemTypes?': type(BaseItemKindSchema).array(),
        'filters?': type(ItemFilterSchema).array(),
        'isFavorite?': 'boolean',
        'mediaTypes?': type(MediaTypeSchema).array(),
        'genres?': 'string[]',
        'genreIds?': 'string.uuid[]',
        'officialRatings?': 'string[]',
        'tags?': 'string[]',
        'years?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'enableUserData?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'person?': 'string',
        'personIds?': 'string.uuid[]',
        'personTypes?': 'string[]',
        'studios?': 'string[]',
        'studioIds?': 'string.uuid[]',
        'userId?': 'string.uuid',
        'nameStartsWithOrGreater?': 'string',
        'nameStartsWith?': 'string',
        'nameLessThan?': 'string',
        'sortBy?': type(ItemSortBySchema).array(),
        'sortOrder?': type(SortOrderSchema).array(),
        'enableImages?': 'boolean',
        'enableTotalRecordCount?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsName: t.procedure
    .input(type({ name: 'string', 'userId?': 'string.uuid' }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsAlbumArtists: t.procedure
    .input(
      type({
        'minCommunityRating?': 'number',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchTerm?': 'string',
        'parentId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'excludeItemTypes?': type(BaseItemKindSchema).array(),
        'includeItemTypes?': type(BaseItemKindSchema).array(),
        'filters?': type(ItemFilterSchema).array(),
        'isFavorite?': 'boolean',
        'mediaTypes?': type(MediaTypeSchema).array(),
        'genres?': 'string[]',
        'genreIds?': 'string.uuid[]',
        'officialRatings?': 'string[]',
        'tags?': 'string[]',
        'years?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'enableUserData?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'person?': 'string',
        'personIds?': 'string.uuid[]',
        'personTypes?': 'string[]',
        'studios?': 'string[]',
        'studioIds?': 'string.uuid[]',
        'userId?': 'string.uuid',
        'nameStartsWithOrGreater?': 'string',
        'nameStartsWith?': 'string',
        'nameLessThan?': 'string',
        'sortBy?': type(ItemSortBySchema).array(),
        'sortOrder?': type(SortOrderSchema).array(),
        'enableImages?': 'boolean',
        'enableTotalRecordCount?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsNameImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        name: 'string',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
        imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headArtistsNameImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        name: 'string',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
        imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsItemIdInstantMix: t.procedure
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
  getArtistsItemIdSimilar: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'excludeArtistIds?': 'string.uuid[]',
        'userId?': 'string.uuid',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(ItemFieldsSchema).array(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
