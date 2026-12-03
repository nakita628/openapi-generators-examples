import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  LocationTypeSchema,
  SeriesStatusSchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const TrailersRouter = t.router({
  getTrailers: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe('The user id.'),
        'maxOfficialRating?': type('string | null').describe(
          'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'hasThemeSong?': type('boolean | null').describe(
          'Optional filter by items with theme songs.',
        ),
        'hasThemeVideo?': type('boolean | null').describe(
          'Optional filter by items with theme videos.',
        ),
        'hasSubtitles?': type('boolean | null').describe(
          'Optional filter by items with subtitles.',
        ),
        'hasSpecialFeature?': type('boolean | null').describe(
          'Optional filter by items with special features.',
        ),
        'hasTrailer?': type('boolean | null').describe('Optional filter by items with trailers.'),
        'adjacentTo?': type('string | null').describe(
          'Optional. Return items that are siblings of a supplied item.',
        ),
        'parentIndexNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional filter by parent index number.'),
        'hasParentalRating?': type('boolean | null').describe(
          'Optional filter by items that have or do not have a parental rating.',
        ),
        'isHd?': type('boolean | null').describe('Optional filter by items that are HD or not.'),
        'is4K?': type('boolean | null').describe('Optional filter by items that are 4K or not.'),
        'locationTypes?': type(type(LocationTypeSchema).array())
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
          ),
        'excludeLocationTypes?': type(type(LocationTypeSchema).array())
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
          ),
        'isMissing?': type('boolean | null').describe(
          'Optional filter by items that are missing episodes or not.',
        ),
        'isUnaired?': type('boolean | null').describe(
          'Optional filter by items that are unaired episodes or not.',
        ),
        'minCommunityRating?': type('number | null').describe(
          'Optional filter by minimum community rating.',
        ),
        'minCriticRating?': type('number | null').describe(
          'Optional filter by minimum critic rating.',
        ),
        'minPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum premiere date. Format = ISO.'),
        'minDateLastSaved?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date. Format = ISO.'),
        'minDateLastSavedForUser?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum last saved date for the current user. Format = ISO.'),
        'maxPremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The maximum premiere date. Format = ISO.'),
        'hasOverview?': type('boolean | null').describe(
          'Optional filter by items that have an overview or not.',
        ),
        'hasImdbId?': type('boolean | null').describe(
          'Optional filter by items that have an imdb id or not.',
        ),
        'hasTmdbId?': type('boolean | null').describe(
          'Optional filter by items that have a tmdb id or not.',
        ),
        'hasTvdbId?': type('boolean | null').describe(
          'Optional filter by items that have a tvdb id or not.',
        ),
        'excludeItemIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'recursive?': type('boolean | null').describe(
          'When searching within folders, this determines whether or not the search will be recursive. true/false.',
        ),
        'searchTerm?': type('string | null').describe('Optional. Filter based on a search term.'),
        'sortOrder?': type('string | null').describe('Sort Order - Ascending,Descending.'),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          ),
        'excludeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        ),
        'filters?': type(type(ItemFilterSchema).array())
          .or('null')
          .describe(
            'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
          ),
        'isFavorite?': type('boolean | null').describe(
          'Optional filter by items that are marked as favorite, or not.',
        ),
        'mediaTypes?': type('string[] | null').describe(
          'Optional filter by MediaType. Allows multiple, comma delimited.',
        ),
        'imageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe(
            'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
          ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
        'isPlayed?': type('boolean | null').describe(
          'Optional filter by items that are played, or not.',
        ),
        'genres?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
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
          'Optional. If specified, results will be filtered to include only those containing the specified person id.',
        ),
        'personTypes?': type('string[] | null').describe(
          'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
        ),
        'studios?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
        ),
        'artists?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
        ),
        'excludeArtistIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
        ),
        'artistIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
        ),
        'albumArtistIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
        ),
        'contributingArtistIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
        ),
        'albums?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
        ),
        'albumIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
        ),
        'ids?': type('string.uuid[] | null').describe(
          "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
        ),
        'videoTypes?': type(type(VideoTypeSchema).array())
          .or('null')
          .describe(
            'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
          ),
        'minOfficialRating?': type('string | null').describe(
          'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
        ),
        'isLocked?': type('boolean | null').describe('Optional filter by items that are locked.'),
        'isPlaceHolder?': type('boolean | null').describe(
          'Optional filter by items that are placeholders.',
        ),
        'hasOfficialRating?': type('boolean | null').describe(
          'Optional filter by items that have official ratings.',
        ),
        'collapseBoxSetItems?': type('boolean | null').describe(
          'Whether or not to hide items behind their boxsets.',
        ),
        'minWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Filter by the minimum width of the item.'),
        'minHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Filter by the minimum height of the item.'),
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Filter by the maximum width of the item.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Filter by the maximum height of the item.'),
        'is3D?': type('boolean | null').describe('Optional filter by items that are 3D, or not.'),
        'seriesStatus?': type(type(SeriesStatusSchema).array())
          .or('null')
          .describe('Optional filter by Series Status. Allows multiple, comma delimited.'),
        'nameStartsWithOrGreater?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally or greater than a given input string.',
        ),
        'nameStartsWith?': type('string | null').describe(
          'Optional filter by items whose name is sorted equally than a given input string.',
        ),
        'nameLessThan?': type('string | null').describe(
          'Optional filter by items whose name is equally or lesser than a given input string.',
        ),
        'studioIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
        ),
        'genreIds?': type('string.uuid[] | null').describe(
          'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
        ),
        'enableTotalRecordCount?': type('boolean').describe(
          'Optional. Enable the total record count.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional, include image information in output.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrailersItemIdSimilar: t.procedure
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
})
