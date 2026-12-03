import { t, type UnwrapSchema } from 'elysia'

export const TrailersModel = {
  GetTrailersQuery: t.Object({
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'The user id.' }), t.Null()]),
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
  GetSimilarTrailersParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetSimilarTrailersQuery: t.Object({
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
} as const

export type TrailersModel = {
  [k in keyof typeof TrailersModel]: UnwrapSchema<(typeof TrailersModel)[k]>
}
