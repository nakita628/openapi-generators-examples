import { t, type UnwrapSchema } from 'elysia'
import { NameIdPairSchema, TunerHostInfoSchema } from '../../components/schemas'

export const LivetvModel = {
  GetChannelMappingOptionsQuery: t.Object({
    providerId: t.Optional(t.Union([t.String({ description: 'Provider id.' }), t.Null()])),
  }),
  GetLiveTvChannelsQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['TV', 'Radio'], { description: 'Enum ChannelType.', default: undefined }),
    ),
    userId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Optional. Filter by user and attach user data.' }),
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
    isMovie: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Filter for movies.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for series.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for news.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for kids.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for sports.' }), t.Null()]),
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
    isFavorite: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by channels that are favorites, or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isLiked: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Filter by channels that are liked, or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isDisliked: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Filter by channels that are disliked, or not.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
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
          { description: '"Optional. The image types to include in the output.' },
        ),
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
              'Optional. Specify additional fields of information to return in the output.',
          },
        ),
        t.Null(),
      ]),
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
    sortBy: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Optional. Key to sort by.' }), t.Null()]),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['Ascending', 'Descending'], {
        description: 'An enum representing the sorting order.',
        default: undefined,
      }),
    ),
    enableFavoriteSorting: t.Optional(
      t.Boolean({
        description: 'Optional. Incorporate favorite and like status into channel sorting.',
        default: false,
      }),
    ),
    addCurrentProgram: t.Optional(
      t.Boolean({
        description: 'Optional. Adds current program info to each channel.',
        default: true,
      }),
    ),
  }),
  GetChannelParams: t.Object({
    channelId: t.String({ format: 'uuid', description: 'Channel id.' }),
  }),
  GetChannelQuery: t.Object({
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. Attach user data.' }), t.Null()]),
    ),
  }),
  AddListingProviderQuery: t.Object({
    pw: t.Optional(t.Union([t.String({ description: 'Password.' }), t.Null()])),
    validateListings: t.Optional(t.Boolean({ description: 'Validate listings.', default: false })),
    validateLogin: t.Optional(t.Boolean({ description: 'Validate login.', default: false })),
  }),
  DeleteListingProviderQuery: t.Object({
    id: t.Optional(t.Union([t.String({ description: 'Listing provider id.' }), t.Null()])),
  }),
  GetLineupsQuery: t.Object({
    id: t.Optional(t.Union([t.String({ description: 'Provider id.' }), t.Null()])),
    type: t.Optional(t.Union([t.String({ description: 'Provider type.' }), t.Null()])),
    location: t.Optional(t.Union([t.String({ description: 'Location.' }), t.Null()])),
    country: t.Optional(t.Union([t.String({ description: 'Country.' }), t.Null()])),
  }),
  GetLineupsResponse200: t.Array(NameIdPairSchema),
  GetSchedulesDirectCountriesResponse200: t.File(),
  GetLiveRecordingFileParams: t.Object({ recordingId: t.String({ description: 'Recording id.' }) }),
  GetLiveStreamFileParams: t.Object({
    streamId: t.String({ description: 'Stream id.' }),
    container: t.String({ description: 'Container type.' }),
  }),
  GetLiveTvProgramsQuery: t.Object({
    channelIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: 'The channels to return guide information for.',
        }),
        t.Null(),
      ]),
    ),
    userId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Optional. Filter by user id.' }),
        t.Null(),
      ]),
    ),
    minStartDate: t.Optional(
      t.Union([t.Date({ description: 'Optional. The minimum premiere start date.' }), t.Null()]),
    ),
    hasAired: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by programs that have completed airing, or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isAiring: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by programs that are currently airing, or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxStartDate: t.Optional(
      t.Union([t.Date({ description: 'Optional. The maximum premiere start date.' }), t.Null()]),
    ),
    minEndDate: t.Optional(
      t.Union([t.Date({ description: 'Optional. The minimum premiere end date.' }), t.Null()]),
    ),
    maxEndDate: t.Optional(
      t.Union([t.Date({ description: 'Optional. The maximum premiere end date.' }), t.Null()]),
    ),
    isMovie: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Filter for movies.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for series.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for news.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for kids.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for sports.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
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
    sortBy: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
        }),
        t.Null(),
      ]),
    ),
    sortOrder: t.Optional(
      t.Union([t.String({ description: 'Sort Order - Ascending,Descending.' }), t.Null()]),
    ),
    genres: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'The genres to return guide information for.' }),
        t.Null(),
      ]),
    ),
    genreIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: 'The genre ids to return guide information for.',
        }),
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
    seriesTimerId: t.Optional(
      t.Union([t.String({ description: 'Optional. Filter by series timer id.' }), t.Null()]),
    ),
    librarySeriesId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Optional. Filter by library series id.' }),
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
              'Optional. Specify additional fields of information to return in the output.',
          },
        ),
        t.Null(),
      ]),
    ),
    enableTotalRecordCount: t.Optional(
      t.Boolean({ description: 'Retrieve total record count.', default: true }),
    ),
  }),
  GetRecommendedProgramsQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Optional. filter by user id.' }),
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
    isAiring: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by programs that are currently airing, or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    hasAired: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by programs that have completed airing, or not.',
              }),
              t.Null(),
            ]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for series.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for movies.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for news.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for kids.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for sports.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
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
    genreIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: 'The genres to return guide information for.',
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
              'Optional. Specify additional fields of information to return in the output.',
          },
        ),
        t.Null(),
      ]),
    ),
    enableUserData: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. include user data.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableTotalRecordCount: t.Optional(
      t.Boolean({ description: 'Retrieve total record count.', default: true }),
    ),
  }),
  GetProgramParams: t.Object({ programId: t.String({ description: 'Program id.' }) }),
  GetProgramQuery: t.Object({
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. Attach user data.' }), t.Null()]),
    ),
  }),
  GetRecordingsQuery: t.Object({
    channelId: t.Optional(
      t.Union([t.String({ description: 'Optional. Filter by channel id.' }), t.Null()]),
    ),
    userId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Optional. Filter by user and attach user data.' }),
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
    status: t.Optional(
      t.UnionEnum(
        ['New', 'InProgress', 'Completed', 'Cancelled', 'ConflictedOk', 'ConflictedNotOk', 'Error'],
        { default: undefined },
      ),
    ),
    isInProgress: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by recordings that are in progress, or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    seriesTimerId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Filter by recordings belonging to a series timer.' }),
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
    isMovie: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Filter for movies.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for series.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for kids.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for sports.' }), t.Null()]),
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
            t.Union([t.Boolean({ description: 'Optional. Filter for news.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isLibraryItem: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Filter for is library item.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableTotalRecordCount: t.Optional(
      t.Boolean({ description: 'Optional. Return total record count.', default: true }),
    ),
  }),
  GetRecordingFoldersQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Optional. Filter by user and attach user data.' }),
        t.Null(),
      ]),
    ),
  }),
  GetRecordingGroupsQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Optional. Filter by user and attach user data.' }),
        t.Null(),
      ]),
    ),
  }),
  GetRecordingGroupParams: t.Object({
    groupId: t.String({ format: 'uuid', description: 'Group id.' }),
  }),
  GetRecordingsSeriesQuery: t.Object({
    channelId: t.Optional(
      t.Union([t.String({ description: 'Optional. Filter by channel id.' }), t.Null()]),
    ),
    userId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Optional. Filter by user and attach user data.' }),
        t.Null(),
      ]),
    ),
    groupId: t.Optional(
      t.Union([t.String({ description: 'Optional. Filter by recording group.' }), t.Null()]),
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
    status: t.Optional(
      t.UnionEnum(
        ['New', 'InProgress', 'Completed', 'Cancelled', 'ConflictedOk', 'ConflictedNotOk', 'Error'],
        { default: undefined },
      ),
    ),
    isInProgress: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by recordings that are in progress, or not.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    seriesTimerId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Filter by recordings belonging to a series timer.' }),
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
    enableTotalRecordCount: t.Optional(
      t.Boolean({ description: 'Optional. Return total record count.', default: true }),
    ),
  }),
  GetRecordingParams: t.Object({
    recordingId: t.String({ format: 'uuid', description: 'Recording id.' }),
  }),
  GetRecordingQuery: t.Object({
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. Attach user data.' }), t.Null()]),
    ),
  }),
  DeleteRecordingParams: t.Object({
    recordingId: t.String({ format: 'uuid', description: 'Recording id.' }),
  }),
  GetSeriesTimersQuery: t.Object({
    sortBy: t.Optional(
      t.Union([t.String({ description: 'Optional. Sort by SortName or Priority.' }), t.Null()]),
    ),
    sortOrder: t.Optional(
      t.UnionEnum(['Ascending', 'Descending'], {
        description: 'An enum representing the sorting order.',
        default: undefined,
      }),
    ),
  }),
  GetSeriesTimerParams: t.Object({ timerId: t.String({ description: 'Timer id.' }) }),
  UpdateSeriesTimerParams: t.Object({ timerId: t.String({ description: 'Timer id.' }) }),
  CancelSeriesTimerParams: t.Object({ timerId: t.String({ description: 'Timer id.' }) }),
  GetTimersQuery: t.Object({
    channelId: t.Optional(
      t.Union([t.String({ description: 'Optional. Filter by channel id.' }), t.Null()]),
    ),
    seriesTimerId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Filter by timers belonging to a series timer.' }),
        t.Null(),
      ]),
    ),
    isActive: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Filter by timers that are active.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    isScheduled: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Filter by timers that are scheduled.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  GetDefaultTimerQuery: t.Object({
    programId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. To attach default values based on a program.' }),
        t.Null(),
      ]),
    ),
  }),
  GetTimerParams: t.Object({ timerId: t.String({ description: 'Timer id.' }) }),
  UpdateTimerParams: t.Object({ timerId: t.String({ description: 'Timer id.' }) }),
  CancelTimerParams: t.Object({ timerId: t.String({ description: 'Timer id.' }) }),
  DeleteTunerHostQuery: t.Object({
    id: t.Optional(t.Union([t.String({ description: 'Tuner host id.' }), t.Null()])),
  }),
  GetTunerHostTypesResponse200: t.Array(NameIdPairSchema),
  DiscoverTunersQuery: t.Object({
    newDevicesOnly: t.Optional(
      t.Boolean({ description: 'Only discover new tuners.', default: false }),
    ),
  }),
  DiscoverTunersResponse200: t.Array(TunerHostInfoSchema),
  DiscvoverTunersQuery: t.Object({
    newDevicesOnly: t.Optional(
      t.Boolean({ description: 'Only discover new tuners.', default: false }),
    ),
  }),
  DiscvoverTunersResponse200: t.Array(TunerHostInfoSchema),
  ResetTunerParams: t.Object({ tunerId: t.String({ description: 'Tuner id.' }) }),
} as const

export type LivetvModel = { [k in keyof typeof LivetvModel]: UnwrapSchema<(typeof LivetvModel)[k]> }
