import { t, type UnwrapSchema } from 'elysia'

export const ArtistsModel = {
  GetArtistsQuery: t.Object({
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
    searchTerm: t.Optional(
      t.Union([t.String({ description: 'Optional. Search term.' }), t.Null()]),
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
              'Optional. Specify additional fields of information to return in the output.',
          },
        ),
        t.Null(),
      ]),
    ),
    excludeItemTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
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
          { description: 'Optional. Specify additional filters to apply.' },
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
    genres: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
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
            'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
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
    studioIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    userId: t.Optional(t.Union([t.String({ format: 'uuid', description: 'User id.' }), t.Null()])),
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
    enableTotalRecordCount: t.Optional(
      t.Boolean({ description: 'Total record count.', default: true }),
    ),
  }),
  GetAlbumArtistsQuery: t.Object({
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
    searchTerm: t.Optional(
      t.Union([t.String({ description: 'Optional. Search term.' }), t.Null()]),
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
              'Optional. Specify additional fields of information to return in the output.',
          },
        ),
        t.Null(),
      ]),
    ),
    excludeItemTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered out based on item type. This allows multiple, comma delimited.',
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
          { description: 'Optional. Specify additional filters to apply.' },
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
    genres: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified, results will be filtered based on genre. This allows multiple, pipe delimited.',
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
            'Optional. If specified, results will be filtered to include only those containing the specified person ids.',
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
    studioIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description:
            'Optional. If specified, results will be filtered based on studio id. This allows multiple, pipe delimited.',
        }),
        t.Null(),
      ]),
    ),
    userId: t.Optional(t.Union([t.String({ format: 'uuid', description: 'User id.' }), t.Null()])),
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
    enableTotalRecordCount: t.Optional(
      t.Boolean({ description: 'Total record count.', default: true }),
    ),
  }),
  GetInstantMixFromArtistsParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetInstantMixFromArtistsQuery: t.Object({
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
  GetSimilarArtistsParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetSimilarArtistsQuery: t.Object({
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
  GetArtistByNameParams: t.Object({ itemId: t.String({ description: 'Studio name.' }) }),
  GetArtistByNameQuery: t.Object({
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
  GetArtistImageParams: t.Object({
    itemId: t.String({ description: 'Artist name.' }),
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
  GetArtistImageQuery: t.Object({
    tag: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        }),
        t.Null(),
      ]),
    ),
    format: t.Optional(
      t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'], {
        description: 'Enum ImageOutputFormat.',
        default: undefined,
      }),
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
  HeadArtistImageParams: t.Object({
    itemId: t.String({ description: 'Artist name.' }),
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
  HeadArtistImageQuery: t.Object({
    tag: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Supply the cache tag from the item object to receive strong caching headers.',
        }),
        t.Null(),
      ]),
    ),
    format: t.Optional(
      t.UnionEnum(['Bmp', 'Gif', 'Jpg', 'Png', 'Webp'], {
        description: 'Enum ImageOutputFormat.',
        default: undefined,
      }),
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
} as const

export type ArtistsModel = {
  [k in keyof typeof ArtistsModel]: UnwrapSchema<(typeof ArtistsModel)[k]>
}
