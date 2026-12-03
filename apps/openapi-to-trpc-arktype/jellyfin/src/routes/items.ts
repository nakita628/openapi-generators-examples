import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlbumInfoRemoteSearchQuerySchema,
  AllThemeMediaResultSchema,
  ArtistInfoRemoteSearchQuerySchema,
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  BookInfoRemoteSearchQuerySchema,
  BoxSetInfoRemoteSearchQuerySchema,
  ExternalIdInfoSchema,
  ImageFormatSchema,
  ImageInfoSchema,
  ImageProviderInfoSchema,
  ImageTypeSchema,
  ItemCountsSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  LocationTypeSchema,
  MediaTypeSchema,
  MetadataEditorInfoSchema,
  MetadataRefreshModeSchema,
  MovieInfoRemoteSearchQuerySchema,
  MusicVideoInfoRemoteSearchQuerySchema,
  PersonLookupInfoRemoteSearchQuerySchema,
  PlaybackInfoDtoSchema,
  PlaybackInfoResponseSchema,
  QueryFiltersLegacySchema,
  QueryFiltersSchema,
  RemoteImageResultSchema,
  RemoteSearchResultSchema,
  RemoteSubtitleInfoSchema,
  SeriesInfoRemoteSearchQuerySchema,
  SeriesStatusSchema,
  SortOrderSchema,
  ThemeMediaResultSchema,
  TrailerInfoRemoteSearchQuerySchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ItemsRouter = t.router({
  getItemsFilters: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'parentId?': 'string.uuid',
        'includeItemTypes?': type(BaseItemKindSchema).array(),
        'mediaTypes?': type(MediaTypeSchema).array(),
      }),
    )
    .output(QueryFiltersLegacySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsFilters2: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'parentId?': 'string.uuid',
        'includeItemTypes?': type(BaseItemKindSchema).array(),
        'isAiring?': 'boolean',
        'isMovie?': 'boolean',
        'isSports?': 'boolean',
        'isKids?': 'boolean',
        'isNews?': 'boolean',
        'isSeries?': 'boolean',
        'recursive?': 'boolean',
      }),
    )
    .output(QueryFiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImages: t.procedure
    .input(type({ itemId: 'string.uuid' }))
    .output(type(ImageInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageType: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
        'imageIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageType: t.procedure
    .input(type({ itemId: 'string.uuid', imageType: ImageTypeSchema.describe('Enum ImageType.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageType: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'imageIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageType: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
        'imageIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tag?': 'string',
        'format?': ImageFormatSchema,
        'percentPlayed?': 'number',
        'unplayedCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'backgroundColor?': 'string',
        'foregroundLayer?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        type({
          itemId: 'string.uuid',
          imageType: ImageTypeSchema.describe('Enum ImageType.'),
          maxWidth: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          maxHeight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          tag: 'string',
          format: ImageFormatSchema.describe('Enum ImageOutputFormat.'),
          percentPlayed: 'number',
          unplayedCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'backgroundColor?': 'string',
          'foregroundLayer?': 'string',
          imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        type({
          itemId: 'string.uuid',
          imageType: ImageTypeSchema.describe('Enum ImageType.'),
          maxWidth: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          maxHeight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'quality?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'fillWidth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'fillHeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          tag: 'string',
          format: ImageFormatSchema.describe('Enum ImageOutputFormat.'),
          percentPlayed: 'number',
          unplayedCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'blur?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'backgroundColor?': 'string',
          'foregroundLayer?': 'string',
          imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postItemsItemIdImagesImageTypeImageIndexIndex: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        imageType: ImageTypeSchema.describe('Enum ImageType.'),
        imageIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        newIndex: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdInstantMix: t.procedure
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
  getItemsItemIdExternalIdInfos: t.procedure
    .input(type({ itemId: 'string.uuid' }))
    .output(type(ExternalIdInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchApplyItemId: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'replaceAllImages?': 'boolean',
        body: RemoteSearchResultSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBook: t.procedure
    .input(BookInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchBoxSet: t.procedure
    .input(BoxSetInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMovie: t.procedure
    .input(MovieInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicAlbum: t.procedure
    .input(AlbumInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicArtist: t.procedure
    .input(ArtistInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchMusicVideo: t.procedure
    .input(MusicVideoInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchPerson: t.procedure
    .input(PersonLookupInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchSeries: t.procedure
    .input(SeriesInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchTrailer: t.procedure
    .input(TrailerInfoRemoteSearchQuerySchema)
    .output(type(RemoteSearchResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRefresh: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'metadataRefreshMode?': MetadataRefreshModeSchema,
        'imageRefreshMode?': MetadataRefreshModeSchema,
        'replaceAllMetadata?': 'boolean',
        'replaceAllImages?': 'boolean',
        'regenerateTrickplay?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItems: t.procedure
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
        'indexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
        'includeItemTypes?': type(BaseItemKindSchema).array(),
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
  deleteItems: t.procedure.input(type({ 'ids?': 'string.uuid[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItemsItemId: t.procedure
    .input(type({ 'userId?': 'string.uuid', itemId: 'string.uuid' }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemId: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        body: BaseItemDtoSchema.describe(
          'This is strictly used as a data transfer object from the api layer.\nThis holds information about a BaseItem in a format that is convenient for the client.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemId: t.procedure.input(type({ itemId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postItemsItemIdContentType: t.procedure
    .input(type({ itemId: 'string.uuid', 'contentType?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdMetadataEditor: t.procedure
    .input(type({ itemId: 'string.uuid' }))
    .output(MetadataEditorInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdAncestors: t.procedure
    .input(type({ itemId: 'string.uuid', 'userId?': 'string.uuid' }))
    .output(type(BaseItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdCollections: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'userId?': 'string.uuid',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(ItemFieldsSchema).array(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdDownload: t.procedure.input(type({ itemId: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItemsItemIdFile: t.procedure.input(type({ itemId: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItemsItemIdSimilar: t.procedure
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
  getItemsItemIdThemeMedia: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'userId?': 'string.uuid',
        'inheritFromParent?': 'boolean',
        'sortBy?': type(ItemSortBySchema).array(),
        'sortOrder?': type(SortOrderSchema).array(),
      }),
    )
    .output(AllThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeSongs: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'userId?': 'string.uuid',
        'inheritFromParent?': 'boolean',
        'sortBy?': type(ItemSortBySchema).array(),
        'sortOrder?': type(SortOrderSchema).array(),
      }),
    )
    .output(ThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeVideos: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'userId?': 'string.uuid',
        'inheritFromParent?': 'boolean',
        'sortBy?': type(ItemSortBySchema).array(),
        'sortOrder?': type(SortOrderSchema).array(),
      }),
    )
    .output(ThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsCounts: t.procedure
    .input(type({ 'userId?': 'string.uuid', 'isFavorite?': 'boolean' }))
    .output(ItemCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdPlaybackInfo: t.procedure
    .input(type({ itemId: 'string.uuid', 'userId?': 'string.uuid' }))
    .output(PlaybackInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdPlaybackInfo: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'userId?': 'string.uuid',
        'maxStreamingBitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startTimeTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'audioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxAudioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'mediaSourceId?': 'string',
        'liveStreamId?': 'string',
        'autoOpenLiveStream?': 'boolean',
        'enableDirectPlay?': 'boolean',
        'enableDirectStream?': 'boolean',
        'enableTranscoding?': 'boolean',
        'allowVideoStreamCopy?': 'boolean',
        'allowAudioStreamCopy?': 'boolean',
        body: PlaybackInfoDtoSchema.describe('Playback info dto.'),
      }),
    )
    .output(PlaybackInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImages: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'type?': ImageTypeSchema,
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'providerName?': 'string',
        'includeAllLanguages?': 'boolean',
      }),
    )
    .output(RemoteImageResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteImagesDownload: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        type: ImageTypeSchema.describe('Enum ImageType.'),
        'imageUrl?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImagesProviders: t.procedure
    .input(type({ itemId: 'string.uuid' }))
    .output(type(ImageProviderInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteSearchSubtitlesLanguage: t.procedure
    .input(type({ itemId: 'string.uuid', language: 'string', 'isPerfectMatch?': 'boolean' }))
    .output(type(RemoteSubtitleInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteSearchSubtitlesSubtitleId: t.procedure
    .input(type({ itemId: 'string.uuid', subtitleId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsSuggestions: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'mediaType?': type(MediaTypeSchema).array(),
        'type?': type(BaseItemKindSchema).array(),
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableTotalRecordCount?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdIntros: t.procedure
    .input(type({ 'userId?': 'string.uuid', itemId: 'string.uuid' }))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdLocalTrailers: t.procedure
    .input(type({ 'userId?': 'string.uuid', itemId: 'string.uuid' }))
    .output(type(BaseItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdSpecialFeatures: t.procedure
    .input(type({ 'userId?': 'string.uuid', itemId: 'string.uuid' }))
    .output(type(BaseItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsLatest: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'parentId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'includeItemTypes?': type(BaseItemKindSchema).array(),
        'isPlayed?': 'boolean',
        'enableImages?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'enableUserData?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'groupItems?': 'boolean',
      }),
    )
    .output(type(BaseItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsRoot: t.procedure
    .input(type({ 'userId?': 'string.uuid' }))
    .output(BaseItemDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
