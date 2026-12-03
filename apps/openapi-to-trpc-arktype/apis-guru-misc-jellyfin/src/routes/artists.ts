import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
} from '../components'

const t = initTRPC.create()

export const ArtistsRouter = t.router({
  getArtists: t.procedure
    .input(
      type({
        'minCommunityRating?': type('number | null').describe(
          'Optional filter by minimum community rating.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'searchTerm?': type('string | null').describe('Optional. Search term.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'excludeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
        ),
        'includeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        ),
        'filters?': type(type(ItemFilterSchema).array())
          .or('null')
          .describe('Optional. Specify additional filters to apply.'),
        'isFavorite?': type('boolean | null').describe(
          'Optional filter by items that are marked as favorite, or not.',
        ),
        'mediaTypes?': type('string[] | null').describe(
          'Optional filter by MediaType. Allows multiple, comma delimited.',
        ),
        'genres?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
        ),
        'genreIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
        ),
        'officialRatings?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
        ),
        'tags?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
        ),
        'years?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
          ),
        'enableUserData?': type('boolean | null').describe('Optional, include user data.'),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional, the max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'person?': type('string | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
        ),
        'personIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
        ),
        'personTypes?': type('string[] | null').describe(
          'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
        ),
        'studios?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
        ),
        'studioIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
        ),
        'userId?': type('string.uuid | null').describe('User id.'),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional, include image information in output.',
        ),
        'enableTotalRecordCount?': type('boolean').describe('Total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsAlbumArtists: t.procedure
    .input(
      type({
        'minCommunityRating?': type('number | null').describe(
          'Optional filter by minimum community rating.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'searchTerm?': type('string | null').describe('Optional. Search term.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'excludeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
        ),
        'includeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        ),
        'filters?': type(type(ItemFilterSchema).array())
          .or('null')
          .describe('Optional. Specify additional filters to apply.'),
        'isFavorite?': type('boolean | null').describe(
          'Optional filter by items that are marked as favorite, or not.',
        ),
        'mediaTypes?': type('string[] | null').describe(
          'Optional filter by MediaType. Allows multiple, comma delimited.',
        ),
        'genres?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
        ),
        'genreIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
        ),
        'officialRatings?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
        ),
        'tags?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
        ),
        'years?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
          ),
        'enableUserData?': type('boolean | null').describe('Optional, include user data.'),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional, the max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'person?': type('string | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person.',
        ),
        'personIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
        ),
        'personTypes?': type('string[] | null').describe(
          'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
        ),
        'studios?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
        ),
        'studioIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
        ),
        'userId?': type('string.uuid | null').describe('User id.'),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional, include image information in output.',
        ),
        'enableTotalRecordCount?': type('boolean').describe('Total record count.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsIdInstantMix: t.procedure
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
  getArtistsItemIdSimilar: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'excludeArtistIds?': type('string.uuid[] | null').describe('Exclude artist ids.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsName: t.procedure
    .input(
      type({
        name: type('string').describe('Studio name.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArtistsNameImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        name: type('string').describe('Artist name.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Image index.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headArtistsNameImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        name: type('string').describe('Artist name.'),
        imageType: ImageTypeSchema,
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'format?': ImageFormatSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'width?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image width to return.'),
        'height?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The fixed image height to return.'),
        'quality?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Image index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
