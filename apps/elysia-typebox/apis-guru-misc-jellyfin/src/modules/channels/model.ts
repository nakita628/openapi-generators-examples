import { t, type UnwrapSchema } from 'elysia'
import { ChannelFeaturesSchema } from '../../components/schemas'

export const ChannelsModel = {
  GetChannelsQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'User Id to filter by. Use System.Guid.Empty to not filter by user.',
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
    supportsLatestItems: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by channels that support getting latest items.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    supportsMediaDeletion: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Optional. Filter by channels that support media deletion.',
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
              t.Boolean({ description: 'Optional. Filter by channels that are favorite.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  GetAllChannelFeaturesResponse200: t.Array(ChannelFeaturesSchema),
  GetLatestChannelItemsQuery: t.Object({
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. User Id.' }), t.Null()]),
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
    channelIds: t.Optional(
      t.Union([
        t.Array(t.String({ format: 'uuid' }), {
          description: "Optional. Specify one or more channel id's, comma delimited.",
        }),
        t.Null(),
      ]),
    ),
  }),
  GetChannelFeaturesParams: t.Object({
    channelId: t.String({ format: 'uuid', description: 'Channel id.' }),
  }),
  GetChannelItemsParams: t.Object({
    channelId: t.String({ format: 'uuid', description: 'Channel Id.' }),
  }),
  GetChannelItemsQuery: t.Object({
    folderId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. Folder Id.' }), t.Null()]),
    ),
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. User Id.' }), t.Null()]),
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
    sortOrder: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Sort Order - Ascending,Descending.' }),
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
    sortBy: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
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
  }),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
