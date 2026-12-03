import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlbumInfoRemoteSearchQuerySchema,
  AllThemeMediaResultSchema,
  ArtistInfoRemoteSearchQuerySchema,
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemPersonSchema,
  BookInfoRemoteSearchQuerySchema,
  BoxSetInfoRemoteSearchQuerySchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  DayOfWeekSchema,
  DeviceProfileSchema,
  ExternalIdInfoSchema,
  ExternalUrlSchema,
  ImageFormatSchema,
  ImageInfoSchema,
  ImageOrientationSchema,
  ImageProviderInfoSchema,
  ImageTypeSchema,
  IsoTypeSchema,
  ItemCountsSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  LocationTypeSchema,
  MediaSourceInfoSchema,
  MediaStreamSchema,
  MediaUrlSchema,
  MetadataEditorInfoSchema,
  MetadataFieldSchema,
  MetadataRefreshModeSchema,
  MovieInfoRemoteSearchQuerySchema,
  MusicVideoInfoRemoteSearchQuerySchema,
  NameGuidPairSchema,
  PersonLookupInfoRemoteSearchQuerySchema,
  PlayAccessSchema,
  PlaybackInfoResponseSchema,
  ProgramAudioSchema,
  QueryFiltersLegacySchema,
  QueryFiltersSchema,
  RemoteImageResultSchema,
  RemoteSearchResultSchema,
  RemoteSubtitleInfoSchema,
  SeriesInfoRemoteSearchQuerySchema,
  SeriesStatusSchema,
  ThemeMediaResultSchema,
  TrailerInfoRemoteSearchQuerySchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ItemsRouter = t.router({
  getItems: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe('The user id supplied as query parameter.'),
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
        'includeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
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
  deleteItems: t.procedure
    .input(type({ 'ids?': type('string.uuid[] | null').describe('The item ids.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsCounts: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          "Optional. Get counts from a specific user's library.",
        ),
        'isFavorite?': type('boolean | null').describe('Optional. Get counts of favorite items.'),
      }),
    )
    .output(ItemCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsFilters: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe('Optional. User id.'),
        'parentId?': type('string.uuid | null').describe('Optional. Parent id.'),
        'includeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        ),
        'mediaTypes?': type('string[] | null').describe(
          'Optional. Filter by MediaType. Allows multiple, comma delimited.',
        ),
      }),
    )
    .output(QueryFiltersLegacySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsFilters2: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe('Optional. User id.'),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'includeItemTypes?': type('string[] | null').describe(
          'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        ),
        'isAiring?': type('boolean | null').describe('Optional. Is item airing.'),
        'isMovie?': type('boolean | null').describe('Optional. Is item movie.'),
        'isSports?': type('boolean | null').describe('Optional. Is item sports.'),
        'isKids?': type('boolean | null').describe('Optional. Is item kids.'),
        'isNews?': type('boolean | null').describe('Optional. Is item news.'),
        'isSeries?': type('boolean | null').describe('Optional. Is item series.'),
        'recursive?': type('boolean | null').describe('Optional. Search recursive.'),
      }),
    )
    .output(QueryFiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsRemoteSearchApplyItemId: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        'replaceAllImages?': type('boolean').describe(
          'Optional. Whether or not to replace all images. Default: True.',
        ),
        'AlbumArtist?': RemoteSearchResultSchema,
        'Artists?': type(type(RemoteSearchResultSchema).array()).or('null'),
        'ImageUrl?': 'string | null',
        'IndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'IndexNumberEnd?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'Name?': type('string | null').describe('Gets or sets the name.'),
        'Overview?': 'string | null',
        'ParentIndexNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'PremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'ProductionYear?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the year.'),
        'ProviderIds?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Gets or sets the provider ids.'),
        'SearchProviderName?': 'string | null',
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
  getItemsRemoteSearchImage: t.procedure
    .input(
      type({
        imageUrl: type('string').describe('The image url.'),
        providerName: type('string').describe('The provider name.'),
      }),
    )
    .query(() => {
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
  getItemsIdInstantMix: t.procedure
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
  postItemsItemId: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'AirDays?': type(type(DayOfWeekSchema).array())
          .or('null')
          .describe('Gets or sets the air days.'),
        'AirTime?': type('string | null').describe('Gets or sets the air time.'),
        'AirsAfterSeasonNumber?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'AirsBeforeEpisodeNumber?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'AirsBeforeSeasonNumber?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'Album?': type('string | null').describe('Gets or sets the album.'),
        'AlbumArtist?': type('string | null').describe('Gets or sets the album artist.'),
        'AlbumArtists?': type(type(NameGuidPairSchema).array())
          .or('null')
          .describe('Gets or sets the album artists.'),
        'AlbumCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the album count.'),
        'AlbumId?': type('string.uuid | null').describe('Gets or sets the album id.'),
        'AlbumPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the album image tag.',
        ),
        'Altitude?': 'number | null',
        'Aperture?': 'number | null',
        'ArtistCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'ArtistItems?': type(type(NameGuidPairSchema).array())
          .or('null')
          .describe('Gets or sets the artist items.'),
        'Artists?': type('string[] | null').describe('Gets or sets the artists.'),
        'AspectRatio?': type('string | null').describe('Gets or sets the aspect ratio.'),
        'Audio?': ProgramAudioSchema,
        'BackdropImageTags?': type('string[] | null').describe(
          'Gets or sets the backdrop image tags.',
        ),
        'CameraMake?': 'string | null',
        'CameraModel?': 'string | null',
        'CanDelete?': 'boolean | null',
        'CanDownload?': 'boolean | null',
        'ChannelId?': type('string.uuid | null').describe('Gets or sets the channel identifier.'),
        'ChannelName?': 'string | null',
        'ChannelNumber?': 'string | null',
        'ChannelPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the channel primary image tag.',
        ),
        'ChannelType?': ChannelTypeSchema,
        'Chapters?': type(type(ChapterInfoSchema).array())
          .or('null')
          .describe('Gets or sets the chapters.'),
        'ChildCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the child count.'),
        'CollectionType?': type('string | null').describe(
          'Gets or sets the type of the collection.',
        ),
        'CommunityRating?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Gets or sets the community rating.'),
        'CompletionPercentage?': type('number | null').describe(
          'Gets or sets the completion percentage.',
        ),
        'Container?': 'string | null',
        'CriticRating?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Gets or sets the critic rating.'),
        'CumulativeRunTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Gets or sets the cumulative run time ticks.'),
        'CurrentProgram?': BaseItemDtoSchema,
        'CustomRating?': type('string | null').describe('Gets or sets the custom rating.'),
        'DateCreated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the date created.'),
        'DateLastMediaAdded?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'DisplayOrder?': type('string | null').describe('Gets or sets the display order.'),
        'DisplayPreferencesId?': type('string | null').describe(
          'Gets or sets the display preferences id.',
        ),
        'EnableMediaSourceDisplay?': 'boolean | null',
        'EndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the end date.'),
        'EpisodeCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the episode count.'),
        'EpisodeTitle?': type('string | null').describe('Gets or sets the episode title.'),
        'Etag?': type('string | null').describe('Gets or sets the etag.'),
        'ExposureTime?': 'number | null',
        'ExternalUrls?': type(type(ExternalUrlSchema).array())
          .or('null')
          .describe('Gets or sets the external urls.'),
        'ExtraType?': 'string | null',
        'FocalLength?': 'number | null',
        'ForcedSortName?': 'string | null',
        'GenreItems?': type(type(NameGuidPairSchema).array()).or('null'),
        'Genres?': type('string[] | null').describe('Gets or sets the genres.'),
        'HasSubtitles?': 'boolean | null',
        'Height?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'Id?': type('string.uuid').describe('Gets or sets the id.'),
        'ImageBlurHashes?': type(
          type({
            'Art?': type({ '[string]': 'string' }),
            'Backdrop?': type({ '[string]': 'string' }),
            'Banner?': type({ '[string]': 'string' }),
            'Box?': type({ '[string]': 'string' }),
            'BoxRear?': type({ '[string]': 'string' }),
            'Chapter?': type({ '[string]': 'string' }),
            'Disc?': type({ '[string]': 'string' }),
            'Logo?': type({ '[string]': 'string' }),
            'Menu?': type({ '[string]': 'string' }),
            'Primary?': type({ '[string]': 'string' }),
            'Profile?': type({ '[string]': 'string' }),
            'Screenshot?': type({ '[string]': 'string' }),
            'Thumb?': type({ '[string]': 'string' }),
          }),
        )
          .or('null')
          .describe(
            'Gets or sets the blurhashes for the image tags.\r\nMaps image type to dictionary mapping image tag to blurhash value.',
          ),
        'ImageOrientation?': ImageOrientationSchema,
        'ImageTags?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Gets or sets the image tags.'),
        'IndexNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the index number.'),
        'IndexNumberEnd?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the index number end.'),
        'IsFolder?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is folder.',
        ),
        'IsHD?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is HD.',
        ),
        'IsKids?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is kids.',
        ),
        'IsLive?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is live.',
        ),
        'IsMovie?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is movie.',
        ),
        'IsNews?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is news.',
        ),
        'IsPlaceHolder?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is place holder.',
        ),
        'IsPremiere?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is premiere.',
        ),
        'IsRepeat?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is repeat.',
        ),
        'IsSeries?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is series.',
        ),
        'IsSports?': type('boolean | null').describe(
          'Gets or sets a value indicating whether this instance is sports.',
        ),
        'IsoSpeedRating?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'IsoType?': IsoTypeSchema,
        'Latitude?': 'number | null',
        'LocalTrailerCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the local trailer count.'),
        'LocationType?': LocationTypeSchema,
        'LockData?': type('boolean | null').describe(
          'Gets or sets a value indicating whether [enable internet providers].',
        ),
        'LockedFields?': type(type(MetadataFieldSchema).array())
          .or('null')
          .describe('Gets or sets the locked fields.'),
        'Longitude?': 'number | null',
        'MediaSourceCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'MediaSources?': type(type(MediaSourceInfoSchema).array())
          .or('null')
          .describe('Gets or sets the media versions.'),
        'MediaStreams?': type(type(MediaStreamSchema).array())
          .or('null')
          .describe('Gets or sets the media streams.'),
        'MediaType?': type('string | null').describe('Gets or sets the type of the media.'),
        'MovieCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the movie count.'),
        'MusicVideoCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the music video count.'),
        'Name?': type('string | null').describe('Gets or sets the name.'),
        'Number?': type('string | null').describe('Gets or sets the number.'),
        'OfficialRating?': type('string | null').describe('Gets or sets the official rating.'),
        'OriginalTitle?': 'string | null',
        'Overview?': type('string | null').describe('Gets or sets the overview.'),
        'ParentArtImageTag?': type('string | null').describe(
          'Gets or sets the parent art image tag.',
        ),
        'ParentArtItemId?': type('string | null').describe(
          'If the item does not have a art, this will hold the Id of the Parent that has one.',
        ),
        'ParentBackdropImageTags?': type('string[] | null').describe(
          'Gets or sets the parent backdrop image tags.',
        ),
        'ParentBackdropItemId?': type('string | null').describe(
          'If the item does not have any backdrops, this will hold the Id of the Parent that has one.',
        ),
        'ParentId?': type('string.uuid | null').describe('Gets or sets the parent id.'),
        'ParentIndexNumber?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the parent index number.'),
        'ParentLogoImageTag?': type('string | null').describe(
          'Gets or sets the parent logo image tag.',
        ),
        'ParentLogoItemId?': type('string | null').describe(
          'If the item does not have a logo, this will hold the Id of the Parent that has one.',
        ),
        'ParentPrimaryImageItemId?': type('string | null').describe(
          'Gets or sets the parent primary image item identifier.',
        ),
        'ParentPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the parent primary image tag.',
        ),
        'ParentThumbImageTag?': type('string | null').describe(
          'Gets or sets the parent thumb image tag.',
        ),
        'ParentThumbItemId?': type('string | null').describe(
          'Gets or sets the parent thumb item id.',
        ),
        'PartCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the part count.'),
        'Path?': type('string | null').describe('Gets or sets the path.'),
        'People?': type(type(BaseItemPersonSchema).array())
          .or('null')
          .describe('Gets or sets the people.'),
        'PlayAccess?': PlayAccessSchema,
        'PlaylistItemId?': type('string | null').describe(
          'Gets or sets the playlist item identifier.',
        ),
        'PreferredMetadataCountryCode?': 'string | null',
        'PreferredMetadataLanguage?': 'string | null',
        'PremiereDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Gets or sets the premiere date.'),
        'PrimaryImageAspectRatio?': type('number | null').describe(
          'Gets or sets the primary image aspect ratio, after image enhancements.',
        ),
        'ProductionLocations?': 'string[] | null',
        'ProductionYear?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the production year.'),
        'ProgramCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'ProgramId?': type('string | null').describe('Gets or sets the program identifier.'),
        'ProviderIds?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Gets or sets the provider ids.'),
        'RecursiveItemCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the recursive item count.'),
        'RemoteTrailers?': type(type(MediaUrlSchema).array())
          .or('null')
          .describe('Gets or sets the trailer urls.'),
        'RunTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Gets or sets the run time ticks.'),
        'ScreenshotImageTags?': type('string[] | null').describe(
          'Gets or sets the screenshot image tags.',
        ),
        'SeasonId?': type('string.uuid | null').describe('Gets or sets the season identifier.'),
        'SeasonName?': type('string | null').describe('Gets or sets the name of the season.'),
        'SeriesCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the series count.'),
        'SeriesId?': type('string.uuid | null').describe('Gets or sets the series id.'),
        'SeriesName?': type('string | null').describe('Gets or sets the name of the series.'),
        'SeriesPrimaryImageTag?': type('string | null').describe(
          'Gets or sets the series primary image tag.',
        ),
        'SeriesStudio?': type('string | null').describe('Gets or sets the series studio.'),
        'SeriesThumbImageTag?': type('string | null').describe(
          'Gets or sets the series thumb image tag.',
        ),
        'SeriesTimerId?': type('string | null').describe(
          'Gets or sets the series timer identifier.',
        ),
        'ServerId?': type('string | null').describe('Gets or sets the server identifier.'),
        'ShutterSpeed?': 'number | null',
        'Software?': 'string | null',
        'SongCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the song count.'),
        'SortName?': type('string | null').describe('Gets or sets the name of the sort.'),
        'SourceType?': type('string | null').describe('Gets or sets the type of the source.'),
        'SpecialFeatureCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the special feature count.'),
        'StartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The start date of the recording, in UTC.'),
        'Status?': type('string | null').describe('Gets or sets the status.'),
        'Studios?': type(type(NameGuidPairSchema).array())
          .or('null')
          .describe('Gets or sets the studios.'),
        'SupportsSync?': type('boolean | null').describe(
          'Gets or sets a value indicating whether [supports synchronize].',
        ),
        'Taglines?': type('string[] | null').describe('Gets or sets the taglines.'),
        'Tags?': type('string[] | null').describe('Gets or sets the tags.'),
        'TimerId?': type('string | null').describe('Gets or sets the timer identifier.'),
        'TrailerCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the trailer count.'),
        'Type?': type('string | null').describe('Gets or sets the type.'),
        'UserData?': UserItemDataDtoSchema,
        'Video3DFormat?': Video3DFormatSchema,
        'VideoType?': VideoTypeSchema,
        'Width?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemId: t.procedure
    .input(type({ itemId: type('string.uuid').describe('The item id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdAncestors: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
      }),
    )
    .output(type(BaseItemDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdContentType: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'contentType?': type('string | null').describe('The content type of the item.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdCriticReviews: t.procedure
    .input(type({ itemId: 'string' }))
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdDownload: t.procedure
    .input(type({ itemId: type('string.uuid').describe('The item id.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdExternalIdInfos: t.procedure
    .input(type({ itemId: type('string.uuid').describe('Item id.') }))
    .output(type(ExternalIdInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdFile: t.procedure
    .input(type({ itemId: type('string.uuid').describe('The item id.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImages: t.procedure
    .input(type({ itemId: type('string.uuid').describe('Item id.') }))
    .output(type(ImageInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageType: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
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
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'format?': ImageFormatSchema,
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Image index.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageType: t.procedure
    .input(type({ itemId: type('string.uuid').describe('Item id.'), imageType: ImageTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageType: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        'imageIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The image index.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageType: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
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
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'format?': ImageFormatSchema,
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
        'imageIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Image index.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Image index.',
        ),
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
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
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'format?': ImageFormatSchema,
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          '(Unused) Image index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The image index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headItemsItemIdImagesImageTypeImageIndex: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Image index.',
        ),
        'maxWidth?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image width to return.'),
        'maxHeight?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum image height to return.'),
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
        'tag?': type('string | null').describe(
          'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        ),
        'cropWhitespace?': type('boolean | null').describe(
          'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
        ),
        'format?': ImageFormatSchema,
        'addPlayedIndicator?': type('boolean | null').describe('Optional. Add a played indicator.'),
        'percentPlayed?': type('number | null').describe(
          'Optional. Percent to render for the percent played overlay.',
        ),
        'unplayedCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Unplayed count overlay to render.'),
        'blur?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Blur image.'),
        'backgroundColor?': type('string | null').describe(
          'Optional. Apply a background color for transparent images.',
        ),
        'foregroundLayer?': type('string | null').describe(
          'Optional. Apply a foreground layer on top of the image.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdImagesImageTypeImageIndexIndex: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        imageType: ImageTypeSchema,
        imageIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Old image index.',
        ),
        'newIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'New image index.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        type({
          itemId: type('string.uuid').describe('Item id.'),
          imageType: ImageTypeSchema,
          maxWidth: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The maximum image width to return.',
          ),
          maxHeight: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The maximum image height to return.',
          ),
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
          tag: type('string').describe(
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          ),
          'cropWhitespace?': type('boolean | null').describe(
            'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          ),
          format: ImageFormatSchema,
          'addPlayedIndicator?': type('boolean | null').describe(
            'Optional. Add a played indicator.',
          ),
          percentPlayed: type('number').describe(
            'Optional. Percent to render for the percent played overlay.',
          ),
          unplayedCount: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Optional. Unplayed count overlay to render.'),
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
  headItemsItemIdImagesImageTypeImageIndexTagFormatMaxWidthMaxHeightPercentPlayedUnplayedCount:
    t.procedure
      .input(
        type({
          itemId: type('string.uuid').describe('Item id.'),
          imageType: ImageTypeSchema,
          maxWidth: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The maximum image width to return.',
          ),
          maxHeight: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The maximum image height to return.',
          ),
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
          tag: type('string').describe(
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          ),
          'cropWhitespace?': type('boolean | null').describe(
            'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
          ),
          format: ImageFormatSchema,
          'addPlayedIndicator?': type('boolean | null').describe(
            'Optional. Add a played indicator.',
          ),
          percentPlayed: type('number').describe(
            'Optional. Percent to render for the percent played overlay.',
          ),
          unplayedCount: type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('Optional. Unplayed count overlay to render.'),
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
  getItemsItemIdMetadataEditor: t.procedure
    .input(type({ itemId: type('string.uuid').describe('The item id.') }))
    .output(MetadataEditorInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdPlaybackInfo: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        userId: type('string.uuid').describe('The user id.'),
      }),
    )
    .output(PlaybackInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdPlaybackInfo: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'maxStreamingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum streaming bitrate.'),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The start time in ticks.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The audio stream index.'),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The subtitle stream index.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum number of audio channels.'),
        'mediaSourceId?': type('string | null').describe('The media source id.'),
        'liveStreamId?': type('string | null').describe('The livestream id.'),
        'autoOpenLiveStream?': type('boolean | null').describe(
          'Whether to auto open the livestream.',
        ),
        'enableDirectPlay?': type('boolean | null').describe(
          'Whether to enable direct play. Default: true.',
        ),
        'enableDirectStream?': type('boolean | null').describe(
          'Whether to enable direct stream. Default: true.',
        ),
        'enableTranscoding?': type('boolean | null').describe(
          'Whether to enable transcoding. Default: true.',
        ),
        'allowVideoStreamCopy?': type('boolean | null').describe(
          'Whether to allow to copy the video stream. Default: true.',
        ),
        'allowAudioStreamCopy?': type('boolean | null').describe(
          'Whether to allow to copy the audio stream. Default: true.',
        ),
        'AllowAudioStreamCopy?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to allow audio stream copy.',
        ),
        'AllowVideoStreamCopy?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable video stream copy.',
        ),
        'AudioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the audio stream index.'),
        'AutoOpenLiveStream?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to auto open the live stream.',
        ),
        'DeviceProfile?': DeviceProfileSchema,
        'EnableDirectPlay?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable direct play.',
        ),
        'EnableDirectStream?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable direct stream.',
        ),
        'EnableTranscoding?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable transcoding.',
        ),
        'LiveStreamId?': type('string | null').describe('Gets or sets the live stream id.'),
        'MaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max audio channels.'),
        'MaxStreamingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max streaming bitrate.'),
        'MediaSourceId?': type('string | null').describe('Gets or sets the media source id.'),
        'StartTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Gets or sets the start time in ticks.'),
        'SubtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the subtitle stream index.'),
        'UserId?': type('string.uuid | null').describe('Gets or sets the playback userId.'),
      }),
    )
    .output(PlaybackInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRefresh: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item id.'),
        'metadataRefreshMode?': MetadataRefreshModeSchema,
        'imageRefreshMode?': MetadataRefreshModeSchema,
        'replaceAllMetadata?': type('boolean').describe(
          '(Optional) Determines if metadata should be replaced. Only applicable if mode is FullRefresh.',
        ),
        'replaceAllImages?': type('boolean').describe(
          '(Optional) Determines if images should be replaced. Only applicable if mode is FullRefresh.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImages: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item Id.'),
        'type?': ImageTypeSchema,
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'providerName?': type('string | null').describe('Optional. The image provider to use.'),
        'includeAllLanguages?': type('boolean').describe('Optional. Include all languages.'),
      }),
    )
    .output(RemoteImageResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteImagesDownload: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('Item Id.'),
        type: ImageTypeSchema,
        'imageUrl?': type('string | null').describe('The image url.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteImagesProviders: t.procedure
    .input(type({ itemId: type('string.uuid').describe('Item Id.') }))
    .output(type(ImageProviderInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdRemoteSearchSubtitlesLanguage: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        language: type('string').describe('The language of the subtitles.'),
        'isPerfectMatch?': type('boolean | null').describe(
          'Optional. Only show subtitles which are a perfect match.',
        ),
      }),
    )
    .output(type(RemoteSubtitleInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemIdRemoteSearchSubtitlesSubtitleId: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        subtitleId: type('string').describe('The subtitle id.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdSimilar: t.procedure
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
  getItemsItemIdThemeMedia: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'inheritFromParent?': type('boolean').describe(
          'Optional. Determines whether or not parent items should be searched for theme media.',
        ),
      }),
    )
    .output(AllThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeSongs: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'inheritFromParent?': type('boolean').describe(
          'Optional. Determines whether or not parent items should be searched for theme media.',
        ),
      }),
    )
    .output(ThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemIdThemeVideos: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'inheritFromParent?': type('boolean').describe(
          'Optional. Determines whether or not parent items should be searched for theme media.',
        ),
      }),
    )
    .output(ThemeMediaResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
