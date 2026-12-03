import { t, type UnwrapSchema } from 'elysia'

export const PersonsModel = {
  GetPersonsQuery: t.Object({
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
    searchTerm: t.Optional(t.Union([t.String({ description: 'The search term.' }), t.Null()])),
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
                description:
                  'Optional filter by items that are marked as favorite, or not. userId is required.',
              }),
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
    excludePersonTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified results will be filtered to exclude those containing the specified PersonType. Allows multiple, comma-delimited.',
        }),
        t.Null(),
      ]),
    ),
    personTypes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Optional. If specified results will be filtered to include only those containing the specified PersonType. Allows multiple, comma-delimited.',
        }),
        t.Null(),
      ]),
    ),
    appearsInItemId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Optional. If specified, person results will be filtered on items related to said persons.',
        }),
        t.Null(),
      ]),
    ),
    userId: t.Optional(t.Union([t.String({ format: 'uuid', description: 'User id.' }), t.Null()])),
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
  GetPersonParams: t.Object({ name: t.String({ description: 'Person name.' }) }),
  GetPersonQuery: t.Object({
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
  GetPersonImageParams: t.Object({
    name: t.String({ description: 'Person name.' }),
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
  GetPersonImageQuery: t.Object({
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
  HeadPersonImageParams: t.Object({
    name: t.String({ description: 'Person name.' }),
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
  HeadPersonImageQuery: t.Object({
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
  GetPersonImageByIndexParams: t.Object({
    name: t.String({ description: 'Person name.' }),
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
  GetPersonImageByIndexQuery: t.Object({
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
  HeadPersonImageByIndexParams: t.Object({
    name: t.String({ description: 'Person name.' }),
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
  HeadPersonImageByIndexQuery: t.Object({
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

export type PersonsModel = {
  [k in keyof typeof PersonsModel]: UnwrapSchema<(typeof PersonsModel)[k]>
}
