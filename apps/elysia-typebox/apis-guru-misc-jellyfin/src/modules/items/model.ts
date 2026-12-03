import { t, type UnwrapSchema } from 'elysia'
import {
  BaseItemDtoSchema,
  ExternalIdInfoSchema,
  ImageInfoSchema,
  ImageProviderInfoSchema,
  RemoteSearchResultSchema,
  RemoteSubtitleInfoSchema,
} from '../../components/schemas'

export const ItemsModel = {
  GetItemsQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'The user id supplied as query parameter.' }),
        t.Null(),
      ]),
    ),
    maxOfficialRating: t.Optional(
      t.Union([
        t.String({
          description: 'Optional filter by maximum official rating (PG, PG-13, TV-MA, etc).',
        }),
        t.Null(),
      ]),
    ),
    hasThemeSong: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items with theme songs.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasThemeVideo: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items with theme videos.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasSubtitles: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items with subtitles.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasSpecialFeature: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items with special features.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasTrailer: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items with trailers.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    adjacentTo: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Return items that are siblings of a supplied item.' }),
        t.Null(),
      ]),
    ),
    parentIndexNumber: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional filter by parent index number.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasParentalRating: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional filter by items that have or do not have a parental rating.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isHd: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that are HD or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    is4K: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that are 4K or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    locationTypes: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['FileSystem', 'Remote', 'Virtual', 'Offline'], {
            description: 'Enum LocationType.',
            default: undefined,
          }),
          {
            description:
              'Optional. If specified, results will be filtered based on LocationType. This allows multiple, comma delimited.',
          },
        ),
        t.Null(),
      ]),
    ),
    excludeLocationTypes: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['FileSystem', 'Remote', 'Virtual', 'Offline'], {
            description: 'Enum LocationType.',
            default: undefined,
          }),
          {
            description:
              'Optional. If specified, results will be filtered based on the LocationType. This allows multiple, comma delimited.',
          },
        ),
        t.Null(),
      ]),
    ),
    isMissing: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional filter by items that are missing episodes or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isUnaired: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional filter by items that are unaired episodes or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minCommunityRating: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'double',
                description: 'Optional filter by minimum community rating.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minCriticRating: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'double',
                description: 'Optional filter by minimum critic rating.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minPremiereDate: t.Optional(
      t.Union([
        t.Date({ description: 'Optional. The minimum premiere date. Format = ISO.' }),
        t.Null(),
      ]),
    ),
    minDateLastSaved: t.Optional(
      t.Union([
        t.Date({ description: 'Optional. The minimum last saved date. Format = ISO.' }),
        t.Null(),
      ]),
    ),
    minDateLastSavedForUser: t.Optional(
      t.Union([
        t.Date({
          description: 'Optional. The minimum last saved date for the current user. Format = ISO.',
        }),
        t.Null(),
      ]),
    ),
    maxPremiereDate: t.Optional(
      t.Union([
        t.Date({ description: 'Optional. The maximum premiere date. Format = ISO.' }),
        t.Null(),
      ]),
    ),
    hasOverview: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that have an overview or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasImdbId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that have an imdb id or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasTmdbId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that have a tmdb id or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasTvdbId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that have a tvdb id or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    excludeItemIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered by excluding item ids. This allows multiple, comma delimited.',
        }),
        t.Null(),
      ]),
    ),
    startIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of records to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    recursive: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'When searching within folders, this determines whether or not the search will be recursive. true/false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    searchTerm: t.Optional(
      t.Union([t.String({ description: 'Optional. Filter based on a search term.' }), t.Null()]),
    ),
    sortOrder: t.Optional(
      t.Union([t.String({ description: 'Sort Order - Ascending,Descending.' }), t.Null()]),
    ),
    parentId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        }),
        t.Null(),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'AirTime',
              'CanDelete',
              'CanDownload',
              'ChannelInfo',
              'Chapters',
              'ChildCount',
              'CumulativeRunTimeTicks',
              'CustomRating',
              'DateCreated',
              'DateLastMediaAdded',
              'DisplayPreferencesId',
              'Etag',
              'ExternalUrls',
              'Genres',
              'HomePageUrl',
              'ItemCounts',
              'MediaSourceCount',
              'MediaSources',
              'OriginalTitle',
              'Overview',
              'ParentId',
              'Path',
              'People',
              'PlayAccess',
              'ProductionLocations',
              'ProviderIds',
              'PrimaryImageAspectRatio',
              'RecursiveItemCount',
              'Settings',
              'ScreenshotImageTags',
              'SeriesPrimaryImage',
              'SeriesStudio',
              'SortName',
              'SpecialEpisodeNumbers',
              'Studios',
              'BasicSyncInfo',
              'SyncInfo',
              'Taglines',
              'Tags',
              'RemoteTrailers',
              'MediaStreams',
              'SeasonUserData',
              'ServiceName',
              'ThemeSongIds',
              'ThemeVideoIds',
              'ExternalEtag',
              'PresentationUniqueKey',
              'InheritedParentalRatingValue',
              'ExternalSeriesId',
              'SeriesPresentationUniqueKey',
              'DateLastRefreshed',
              'DateLastSaved',
              'RefreshState',
              'ChannelImage',
              'EnableMediaSourceDisplay',
              'Width',
              'Height',
              'ExtraIds',
              'LocalTrailerCount',
              'IsHD',
              'SpecialFeatureCount',
            ],
            {
              description: 'Used to control the data that gets attached to DtoBaseItems.',
              default: undefined,
            },
          ),
          {
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines.',
          },
        ),
        t.Null(),
      ]),
    ),
    excludeItemTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        }),
        t.Null(),
      ]),
    ),
    includeItemTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on the item type. This allows multiple, comma delimited.',
        }),
        t.Null(),
      ]),
    ),
    filters: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'IsFolder',
              'IsNotFolder',
              'IsUnplayed',
              'IsPlayed',
              'IsFavorite',
              'IsResumable',
              'Likes',
              'Dislikes',
              'IsFavoriteOrLikes',
            ],
            { description: 'Enum ItemFilter.', default: undefined },
          ),
          {
            description:
              'Optional. Specify additional filters to apply. This allows multiple, comma delimited. Options: IsFolder, IsNotFolder, IsUnplayed, IsPlayed, IsFavorite, IsResumable, Likes, Dislikes.',
          },
        ),
        t.Null(),
      ]),
    ),
    isFavorite: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional filter by items that are marked as favorite, or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    mediaTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Optional filter by MediaType. Allows multiple, comma delimited.',
        }),
        t.Null(),
      ]),
    ),
    imageTypes: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'Primary',
              'Art',
              'Backdrop',
              'Banner',
              'Logo',
              'Thumb',
              'Disc',
              'Box',
              'Screenshot',
              'Menu',
              'Chapter',
              'BoxRear',
              'Profile',
            ],
            { description: 'Enum ImageType.', default: undefined },
          ),
          {
            description:
              'Optional. If specified, results will be filtered based on those containing image types. This allows multiple, comma delimited.',
          },
        ),
        t.Null(),
      ]),
    ),
    sortBy: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        }),
        t.Null(),
      ]),
    ),
    isPlayed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that are played, or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    genres: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    officialRatings: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on OfficialRating. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on tag. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    years: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Optional. If specified, results will be filtered based on production year. This allows multiple, comma delimited.',
        }),
        t.Null(),
      ]),
    ),
    enableUserData: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional, include user data.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    imageTypeLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional, the max number of images to return, per image type.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableImageTypes: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'Primary',
              'Art',
              'Backdrop',
              'Banner',
              'Logo',
              'Thumb',
              'Disc',
              'Box',
              'Screenshot',
              'Menu',
              'Chapter',
              'BoxRear',
              'Profile',
            ],
            { description: 'Enum ImageType.', default: undefined },
          ),
          { description: 'Optional. The image types to include in the output.' },
        ),
        t.Null(),
      ]),
    ),
    person: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. If specified, results will be filtered to include only those containing the specified person.',
        }),
        t.Null(),
      ]),
    ),
    personIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered to include only those containing the specified person id.',
        }),
        t.Null(),
      ]),
    ),
    personTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, along with Person, results will be filtered to include only those containing the specified person and PersonType. Allows multiple, comma-delimited.',
        }),
        t.Null(),
      ]),
    ),
    studios: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on studio. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    artists: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on artists. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    excludeArtistIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered based on artist id. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    artistIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered to include only those containing the specified artist id.',
        }),
        t.Null(),
      ]),
    ),
    albumArtistIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered to include only those containing the specified album artist id.',
        }),
        t.Null(),
      ]),
    ),
    contributingArtistIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered to include only those containing the specified contributing artist id.',
        }),
        t.Null(),
      ]),
    ),
    albums: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on album. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    albumIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered based on album id. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    ids: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            "Optional. If specific items are needed, specify a list of item id's to retrieve. This allows multiple, comma delimited.",
        }),
        t.Null(),
      ]),
    ),
    videoTypes: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['VideoFile', 'Iso', 'Dvd', 'BluRay'], {
            description: 'Enum VideoType.',
            default: undefined,
          }),
          {
            description:
              'Optional filter by VideoType (videofile, dvd, bluray, iso). Allows multiple, comma delimited.',
          },
        ),
        t.Null(),
      ]),
    ),
    minOfficialRating: t.Optional(
      t.Union([
        t.String({
          description: 'Optional filter by minimum official rating (PG, PG-13, TV-MA, etc).',
        }),
        t.Null(),
      ]),
    ),
    isLocked: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that are locked.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isPlaceHolder: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that are placeholders.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasOfficialRating: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that have official ratings.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    collapseBoxSetItems: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Whether or not to hide items behind their boxsets.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minWidth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Filter by the minimum width of the item.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minHeight: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Filter by the minimum height of the item.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxWidth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Filter by the maximum width of the item.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxHeight: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Filter by the maximum height of the item.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    is3D: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional filter by items that are 3D, or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    seriesStatus: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['Continuing', 'Ended'], {
            description: 'Enum SeriesStatus.',
            default: undefined,
          }),
          { description: 'Optional filter by Series Status. Allows multiple, comma delimited.' },
        ),
        t.Null(),
      ]),
    ),
    nameStartsWithOrGreater: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional filter by items whose name is sorted equally or greater than a given input string.',
        }),
        t.Null(),
      ]),
    ),
    nameStartsWith: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional filter by items whose name is sorted equally than a given input string.',
        }),
        t.Null(),
      ]),
    ),
    nameLessThan: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional filter by items whose name is equally or lesser than a given input string.',
        }),
        t.Null(),
      ]),
    ),
    studioIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    genreIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered based on genre id. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    enableTotalRecordCount: t.Optional(
      t.Boolean({ description: 'Optional. Enable the total record count.', default: true }),
    ),
    enableImages: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional, include image information in output.',
                default: true,
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  DeleteItemsQuery: t.Object({
    ids: t.Optional(
      t.Union([t.Array(t.String({ format: 'uuid' }), { description: 'The item ids.' }), t.Null()]),
    ),
  }),
  GetItemCountsQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: "Optional. Get counts from a specific user's library.",
        }),
        t.Null(),
      ]),
    ),
    isFavorite: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Get counts of favorite items.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  GetQueryFiltersLegacyQuery: t.Object({
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. User id.' }), t.Null()]),
    ),
    parentId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. Parent id.' }), t.Null()]),
    ),
    includeItemTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        }),
        t.Null(),
      ]),
    ),
    mediaTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Optional. Filter by MediaType. Allows multiple, comma delimited.',
        }),
        t.Null(),
      ]),
    ),
  }),
  GetQueryFiltersQuery: t.Object({
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. User id.' }), t.Null()]),
    ),
    parentId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
        }),
        t.Null(),
      ]),
    ),
    includeItemTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on item type. This allows multiple, comma delimited.',
        }),
        t.Null(),
      ]),
    ),
    isAiring: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Is item airing.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isMovie: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Is item movie.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isSports: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Is item sports.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isKids: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Is item kids.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isNews: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Is item news.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isSeries: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Is item series.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    recursive: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Search recursive.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  ApplySearchCriteriaParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
  }),
  ApplySearchCriteriaQuery: t.Object({
    replaceAllImages: t.Optional(
      t.Boolean({
        description: 'Optional. Whether or not to replace all images. Default: True.',
        default: true,
      }),
    ),
  }),
  GetBookRemoteSearchResultsResponse200: t.Array(RemoteSearchResultSchema),
  GetBoxSetRemoteSearchResultsResponse200: t.Array(RemoteSearchResultSchema),
  GetRemoteSearchImageQuery: t.Object({
    imageUrl: t.String({ description: 'The image url.' }),
    providerName: t.String({ description: 'The provider name.' }),
  }),
  GetMovieRemoteSearchResultsResponse200: t.Array(RemoteSearchResultSchema),
  GetMusicAlbumRemoteSearchResultsResponse200: t.Array(RemoteSearchResultSchema),
  GetMusicArtistRemoteSearchResultsResponse200: t.Array(RemoteSearchResultSchema),
  GetMusicVideoRemoteSearchResultsResponse200: t.Array(RemoteSearchResultSchema),
  GetPersonRemoteSearchResultsResponse200: t.Array(RemoteSearchResultSchema),
  GetSeriesRemoteSearchResultsResponse200: t.Array(RemoteSearchResultSchema),
  GetTrailerRemoteSearchResultsResponse200: t.Array(RemoteSearchResultSchema),
  GetInstantMixFromItemParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetInstantMixFromItemQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional. Filter by user id, and attach user data.',
        }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of records to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'AirTime',
              'CanDelete',
              'CanDownload',
              'ChannelInfo',
              'Chapters',
              'ChildCount',
              'CumulativeRunTimeTicks',
              'CustomRating',
              'DateCreated',
              'DateLastMediaAdded',
              'DisplayPreferencesId',
              'Etag',
              'ExternalUrls',
              'Genres',
              'HomePageUrl',
              'ItemCounts',
              'MediaSourceCount',
              'MediaSources',
              'OriginalTitle',
              'Overview',
              'ParentId',
              'Path',
              'People',
              'PlayAccess',
              'ProductionLocations',
              'ProviderIds',
              'PrimaryImageAspectRatio',
              'RecursiveItemCount',
              'Settings',
              'ScreenshotImageTags',
              'SeriesPrimaryImage',
              'SeriesStudio',
              'SortName',
              'SpecialEpisodeNumbers',
              'Studios',
              'BasicSyncInfo',
              'SyncInfo',
              'Taglines',
              'Tags',
              'RemoteTrailers',
              'MediaStreams',
              'SeasonUserData',
              'ServiceName',
              'ThemeSongIds',
              'ThemeVideoIds',
              'ExternalEtag',
              'PresentationUniqueKey',
              'InheritedParentalRatingValue',
              'ExternalSeriesId',
              'SeriesPresentationUniqueKey',
              'DateLastRefreshed',
              'DateLastSaved',
              'RefreshState',
              'ChannelImage',
              'EnableMediaSourceDisplay',
              'Width',
              'Height',
              'ExtraIds',
              'LocalTrailerCount',
              'IsHD',
              'SpecialFeatureCount',
            ],
            {
              description: 'Used to control the data that gets attached to DtoBaseItems.',
              default: undefined,
            },
          ),
          {
            description:
              'Optional. Specify additional fields of information to return in the output.',
          },
        ),
        t.Null(),
      ]),
    ),
    enableImages: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Include image information in output.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableUserData: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Include user data.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    imageTypeLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The max number of images to return, per image type.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableImageTypes: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'Primary',
              'Art',
              'Backdrop',
              'Banner',
              'Logo',
              'Thumb',
              'Disc',
              'Box',
              'Screenshot',
              'Menu',
              'Chapter',
              'BoxRear',
              'Profile',
            ],
            { description: 'Enum ImageType.', default: undefined },
          ),
          { description: 'Optional. The image types to include in the output.' },
        ),
        t.Null(),
      ]),
    ),
  }),
  UpdateItemParams: t.Object({ itemId: t.String({ format: 'uuid', description: 'The item id.' }) }),
  DeleteItemParams: t.Object({ itemId: t.String({ format: 'uuid', description: 'The item id.' }) }),
  GetAncestorsParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetAncestorsQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional. Filter by user id, and attach user data.',
        }),
        t.Null(),
      ]),
    ),
  }),
  GetAncestorsResponse200: t.Array(BaseItemDtoSchema),
  UpdateItemContentTypeParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  UpdateItemContentTypeQuery: t.Object({
    contentType: t.Optional(
      t.Union([t.String({ description: 'The content type of the item.' }), t.Null()]),
    ),
  }),
  GetCriticReviewsParams: t.Object({ itemId: t.String() }),
  GetDownloadParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetExternalIdInfosParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
  }),
  GetExternalIdInfosResponse200: t.Array(ExternalIdInfoSchema),
  GetFileParams: t.Object({ itemId: t.String({ format: 'uuid', description: 'The item id.' }) }),
  GetItemImageInfosParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
  }),
  GetItemImageInfosResponse200: t.Array(ImageInfoSchema),
  GetItemImageParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
  }),
  GetItemImageQuery: t.Object({
    maxWidth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxHeight: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    quality: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    tag: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        }),
        t.Null(),
      ]),
    ),
    cropWhitespace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    format: t.Optional(
      t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'], {
        description: 'Enum ImageOutputFormat.',
        default: undefined,
      }),
    ),
    addPlayedIndicator: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Add a played indicator.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    percentPlayed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'double',
                description: 'Optional. Percent to render for the percent played overlay.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    unplayedCount: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Unplayed count overlay to render.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    blur: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Blur image.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    backgroundColor: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a background color for transparent images.' }),
        t.Null(),
      ]),
    ),
    foregroundLayer: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a foreground layer on top of the image.' }),
        t.Null(),
      ]),
    ),
    imageIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Image index.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  SetItemImageParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
  }),
  DeleteItemImageParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
  }),
  DeleteItemImageQuery: t.Object({
    imageIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The image index.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  HeadItemImageParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
  }),
  HeadItemImageQuery: t.Object({
    maxWidth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxHeight: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    quality: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    tag: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        }),
        t.Null(),
      ]),
    ),
    cropWhitespace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    format: t.Optional(
      t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'], {
        description: 'Enum ImageOutputFormat.',
        default: undefined,
      }),
    ),
    addPlayedIndicator: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Add a played indicator.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    percentPlayed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'double',
                description: 'Optional. Percent to render for the percent played overlay.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    unplayedCount: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Unplayed count overlay to render.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    blur: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Blur image.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    backgroundColor: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a background color for transparent images.' }),
        t.Null(),
      ]),
    ),
    foregroundLayer: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a foreground layer on top of the image.' }),
        t.Null(),
      ]),
    ),
    imageIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Image index.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  GetItemImageByIndexParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
    imageIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Image index.',
    }),
  }),
  GetItemImageByIndexQuery: t.Object({
    maxWidth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxHeight: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    quality: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    tag: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        }),
        t.Null(),
      ]),
    ),
    cropWhitespace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    format: t.Optional(
      t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'], {
        description: 'Enum ImageOutputFormat.',
        default: undefined,
      }),
    ),
    addPlayedIndicator: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Add a played indicator.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    percentPlayed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'double',
                description: 'Optional. Percent to render for the percent played overlay.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    unplayedCount: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Unplayed count overlay to render.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    blur: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Blur image.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    backgroundColor: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a background color for transparent images.' }),
        t.Null(),
      ]),
    ),
    foregroundLayer: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a foreground layer on top of the image.' }),
        t.Null(),
      ]),
    ),
  }),
  SetItemImageByIndexParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
    imageIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: '(Unused) Image index.',
    }),
  }),
  DeleteItemImageByIndexParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
    imageIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The image index.',
    }),
  }),
  HeadItemImageByIndexParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
    imageIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Image index.',
    }),
  }),
  HeadItemImageByIndexQuery: t.Object({
    maxWidth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxHeight: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    quality: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    tag: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        }),
        t.Null(),
      ]),
    ),
    cropWhitespace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    format: t.Optional(
      t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'], {
        description: 'Enum ImageOutputFormat.',
        default: undefined,
      }),
    ),
    addPlayedIndicator: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Add a played indicator.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    percentPlayed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'double',
                description: 'Optional. Percent to render for the percent played overlay.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    unplayedCount: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Unplayed count overlay to render.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    blur: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Blur image.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    backgroundColor: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a background color for transparent images.' }),
        t.Null(),
      ]),
    ),
    foregroundLayer: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a foreground layer on top of the image.' }),
        t.Null(),
      ]),
    ),
  }),
  UpdateItemImageIndexParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
    imageIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Old image index.',
    }),
  }),
  UpdateItemImageIndexQuery: t.Object({
    newIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'New image index.',
      }),
    ),
  }),
  GetItemImage2Params: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
    maxWidth: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum image width to return.',
    }),
    maxHeight: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum image height to return.',
    }),
    tag: t.String({
      description:
        'Optional. Supply the cache tag from the item object to receive strong caching headers.',
    }),
    format: t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'], {
      description: 'Enum ImageOutputFormat.',
      default: undefined,
    }),
    percentPlayed: t.Number({
      format: 'double',
      description: 'Optional. Percent to render for the percent played overlay.',
    }),
    unplayedCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Optional. Unplayed count overlay to render.',
    }),
    imageIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Image index.',
    }),
  }),
  GetItemImage2Query: t.Object({
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    quality: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cropWhitespace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    addPlayedIndicator: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Add a played indicator.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    blur: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Blur image.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    backgroundColor: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a background color for transparent images.' }),
        t.Null(),
      ]),
    ),
    foregroundLayer: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a foreground layer on top of the image.' }),
        t.Null(),
      ]),
    ),
  }),
  HeadItemImage2Params: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item id.' }),
    imageType: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
    maxWidth: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum image width to return.',
    }),
    maxHeight: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum image height to return.',
    }),
    tag: t.String({
      description:
        'Optional. Supply the cache tag from the item object to receive strong caching headers.',
    }),
    format: t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'], {
      description: 'Enum ImageOutputFormat.',
      default: undefined,
    }),
    percentPlayed: t.Number({
      format: 'double',
      description: 'Optional. Percent to render for the percent played overlay.',
    }),
    unplayedCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Optional. Unplayed count overlay to render.',
    }),
    imageIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Image index.',
    }),
  }),
  HeadItemImage2Query: t.Object({
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image width to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The fixed image height to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    quality: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cropWhitespace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    addPlayedIndicator: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Add a played indicator.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    blur: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Blur image.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    backgroundColor: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a background color for transparent images.' }),
        t.Null(),
      ]),
    ),
    foregroundLayer: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Apply a foreground layer on top of the image.' }),
        t.Null(),
      ]),
    ),
  }),
  GetMetadataEditorInfoParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetPlaybackInfoParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetPlaybackInfoQuery: t.Object({
    userId: t.String({ format: 'uuid', description: 'The user id.' }),
  }),
  GetPostedPlaybackInfoParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetPostedPlaybackInfoQuery: t.Object({
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'The user id.' }), t.Null()]),
    ),
    maxStreamingBitrate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum streaming bitrate.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    startTimeTicks: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'The start time in ticks.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The audio stream index.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    subtitleStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The subtitle stream index.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum number of audio channels.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    mediaSourceId: t.Optional(
      t.Union([t.String({ description: 'The media source id.' }), t.Null()]),
    ),
    liveStreamId: t.Optional(t.Union([t.String({ description: 'The livestream id.' }), t.Null()])),
    autoOpenLiveStream: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Whether to auto open the livestream.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableDirectPlay: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Whether to enable direct play. Default: true.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableDirectStream: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Whether to enable direct stream. Default: true.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableTranscoding: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Whether to enable transcoding. Default: true.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowVideoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether to allow to copy the video stream. Default: true.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowAudioStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether to allow to copy the audio stream. Default: true.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  PostParams: t.Object({ itemId: t.String({ format: 'uuid', description: 'Item id.' }) }),
  PostQuery: t.Object({
    metadataRefreshMode: t.Optional(
      t.UnionEnum(['None', 'ValidationOnly', 'Default', 'FullRefresh'], { default: undefined }),
    ),
    imageRefreshMode: t.Optional(
      t.UnionEnum(['None', 'ValidationOnly', 'Default', 'FullRefresh'], { default: undefined }),
    ),
    replaceAllMetadata: t.Optional(
      t.Boolean({
        description:
          '(Optional) Determines if metadata should be replaced. Only applicable if mode is FullRefresh.',
        default: false,
      }),
    ),
    replaceAllImages: t.Optional(
      t.Boolean({
        description:
          '(Optional) Determines if images should be replaced. Only applicable if mode is FullRefresh.',
        default: false,
      }),
    ),
  }),
  GetRemoteImagesParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item Id.' }),
  }),
  GetRemoteImagesQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
          'Primary',
          'Art',
          'Backdrop',
          'Banner',
          'Logo',
          'Thumb',
          'Disc',
          'Box',
          'Screenshot',
          'Menu',
          'Chapter',
          'BoxRear',
          'Profile',
        ],
        { description: 'Enum ImageType.', default: undefined },
      ),
    ),
    startIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of records to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    providerName: t.Optional(
      t.Union([t.String({ description: 'Optional. The image provider to use.' }), t.Null()]),
    ),
    includeAllLanguages: t.Optional(
      t.Boolean({ description: 'Optional. Include all languages.', default: false }),
    ),
  }),
  DownloadRemoteImageParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item Id.' }),
  }),
  DownloadRemoteImageQuery: t.Object({
    type: t.UnionEnum(
      [
        'Primary',
        'Art',
        'Backdrop',
        'Banner',
        'Logo',
        'Thumb',
        'Disc',
        'Box',
        'Screenshot',
        'Menu',
        'Chapter',
        'BoxRear',
        'Profile',
      ],
      { description: 'Enum ImageType.', default: undefined },
    ),
    imageUrl: t.Optional(t.Union([t.String({ description: 'The image url.' }), t.Null()])),
  }),
  GetRemoteImageProvidersParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'Item Id.' }),
  }),
  GetRemoteImageProvidersResponse200: t.Array(ImageProviderInfoSchema),
  SearchRemoteSubtitlesParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
    subtitleId: t.String({ description: 'The language of the subtitles.' }),
  }),
  SearchRemoteSubtitlesQuery: t.Object({
    isPerfectMatch: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Only show subtitles which are a perfect match.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  SearchRemoteSubtitlesResponse200: t.Array(RemoteSubtitleInfoSchema),
  DownloadRemoteSubtitlesParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
    subtitleId: t.String({ description: 'The subtitle id.' }),
  }),
  GetSimilarItemsParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetSimilarItemsQuery: t.Object({
    excludeArtistIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), { description: 'Exclude artist ids.' }),
        t.Null(),
      ]),
    ),
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional. Filter by user id, and attach user data.',
        }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of records to return.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'AirTime',
              'CanDelete',
              'CanDownload',
              'ChannelInfo',
              'Chapters',
              'ChildCount',
              'CumulativeRunTimeTicks',
              'CustomRating',
              'DateCreated',
              'DateLastMediaAdded',
              'DisplayPreferencesId',
              'Etag',
              'ExternalUrls',
              'Genres',
              'HomePageUrl',
              'ItemCounts',
              'MediaSourceCount',
              'MediaSources',
              'OriginalTitle',
              'Overview',
              'ParentId',
              'Path',
              'People',
              'PlayAccess',
              'ProductionLocations',
              'ProviderIds',
              'PrimaryImageAspectRatio',
              'RecursiveItemCount',
              'Settings',
              'ScreenshotImageTags',
              'SeriesPrimaryImage',
              'SeriesStudio',
              'SortName',
              'SpecialEpisodeNumbers',
              'Studios',
              'BasicSyncInfo',
              'SyncInfo',
              'Taglines',
              'Tags',
              'RemoteTrailers',
              'MediaStreams',
              'SeasonUserData',
              'ServiceName',
              'ThemeSongIds',
              'ThemeVideoIds',
              'ExternalEtag',
              'PresentationUniqueKey',
              'InheritedParentalRatingValue',
              'ExternalSeriesId',
              'SeriesPresentationUniqueKey',
              'DateLastRefreshed',
              'DateLastSaved',
              'RefreshState',
              'ChannelImage',
              'EnableMediaSourceDisplay',
              'Width',
              'Height',
              'ExtraIds',
              'LocalTrailerCount',
              'IsHD',
              'SpecialFeatureCount',
            ],
            {
              description: 'Used to control the data that gets attached to DtoBaseItems.',
              default: undefined,
            },
          ),
          {
            description:
              'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  GetThemeMediaParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetThemeMediaQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional. Filter by user id, and attach user data.',
        }),
        t.Null(),
      ]),
    ),
    inheritFromParent: t.Optional(
      t.Boolean({
        description:
          'Optional. Determines whether or not parent items should be searched for theme media.',
        default: false,
      }),
    ),
  }),
  GetThemeSongsParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetThemeSongsQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional. Filter by user id, and attach user data.',
        }),
        t.Null(),
      ]),
    ),
    inheritFromParent: t.Optional(
      t.Boolean({
        description:
          'Optional. Determines whether or not parent items should be searched for theme media.',
        default: false,
      }),
    ),
  }),
  GetThemeVideosParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetThemeVideosQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional. Filter by user id, and attach user data.',
        }),
        t.Null(),
      ]),
    ),
    inheritFromParent: t.Optional(
      t.Boolean({
        description:
          'Optional. Determines whether or not parent items should be searched for theme media.',
        default: false,
      }),
    ),
  }),
} as const

export type ItemsModel = { [k in keyof typeof ItemsModel]: UnwrapSchema<(typeof ItemsModel)[k]> }
