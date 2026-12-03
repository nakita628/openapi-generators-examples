import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  LocationTypeSchema,
  MediaTypeSchema,
  SeriesStatusSchema,
  SortOrderSchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const TrailersRouter = t.router({
  getTrailersItemIdSimilar: t.procedure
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
  getTrailers: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'maxOfficialRating?': 'string',
        'hasThemeSong?': 'boolean',
        'hasThemeVideo?': 'boolean',
        'hasSubtitles?': 'boolean',
        'hasSpecialFeature?': 'boolean',
        'hasTrailer?': 'boolean',
        'adjacentTo?': 'string.uuid',
        'parentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'hasParentalRating?': 'boolean',
        'isHd?': 'boolean',
        'is4K?': 'boolean',
        'locationTypes?': type(LocationTypeSchema).array(),
        'excludeLocationTypes?': type(LocationTypeSchema).array(),
        'isMissing?': 'boolean',
        'isUnaired?': 'boolean',
        'minCommunityRating?': 'number',
        'minCriticRating?': 'number',
        'minPremiereDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDateLastSaved?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'minDateLastSavedForUser?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxPremiereDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'hasOverview?': 'boolean',
        'hasImdbId?': 'boolean',
        'hasTmdbId?': 'boolean',
        'hasTvdbId?': 'boolean',
        'isMovie?': 'boolean',
        'isSeries?': 'boolean',
        'isNews?': 'boolean',
        'isKids?': 'boolean',
        'isSports?': 'boolean',
        'excludeItemIds?': 'string.uuid[]',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'recursive?': 'boolean',
        'searchTerm?': 'string',
        'sortOrder?': type(SortOrderSchema).array(),
        'parentId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'excludeItemTypes?': type(BaseItemKindSchema).array(),
        'filters?': type(ItemFilterSchema).array(),
        'isFavorite?': 'boolean',
        'mediaTypes?': type(MediaTypeSchema).array(),
        'imageTypes?': type(ImageTypeSchema).array(),
        'sortBy?': type(ItemSortBySchema).array(),
        'isPlayed?': 'boolean',
        'genres?': 'string[]',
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
        'artists?': 'string[]',
        'excludeArtistIds?': 'string.uuid[]',
        'artistIds?': 'string.uuid[]',
        'albumArtistIds?': 'string.uuid[]',
        'contributingArtistIds?': 'string.uuid[]',
        'albums?': 'string[]',
        'albumIds?': 'string.uuid[]',
        'ids?': 'string.uuid[]',
        'videoTypes?': type(VideoTypeSchema).array(),
        'minOfficialRating?': 'string',
        'isLocked?': 'boolean',
        'isPlaceHolder?': 'boolean',
        'hasOfficialRating?': 'boolean',
        'collapseBoxSetItems?': 'boolean',
        'minWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'is3D?': 'boolean',
        'seriesStatus?': type(SeriesStatusSchema).array(),
        'nameStartsWithOrGreater?': 'string',
        'nameStartsWith?': 'string',
        'nameLessThan?': 'string',
        'studioIds?': 'string.uuid[]',
        'genreIds?': 'string.uuid[]',
        'audioLanguages?': 'string[]',
        'subtitleLanguages?': 'string[]',
        'enableTotalRecordCount?': 'boolean',
        'enableImages?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
