import { t, type UnwrapSchema } from 'elysia'
import { BoardAssetSchema, ChannelSchema } from '../../components/schemas'

export const V3Model = {
  getV3AffiliatesSearchImagesQuery: t.Object({
    phrase: t.Optional(
      t.Union([t.String({ description: 'Search images using a search phrase.' }), t.Null()]),
    ),
    style: t.Optional(
      t.UnionEnum(['photography', 'vector'], {
        description: 'Specifies the graphical style of images desired.',
        default: undefined,
      }),
    ),
  }),
  getV3AffiliatesSearchImagesHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3AffiliatesSearchVideosQuery: t.Object({
    phrase: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getV3AffiliatesSearchVideosHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3ArtistsImagesQuery: t.Object({
    artist_name: t.Optional(
      t.Union([t.String({ description: 'Name of artist for desired images' }), t.Null()]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'id',
              'allowed_use',
              'alternative_ids',
              'artist',
              'asset_family',
              'asset_type',
              'call_for_image',
              'caption',
              'collection_id',
              'collection_code',
              'collection_name',
              'comp',
              'copyright',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'editorial_segments',
              'event_ids',
              'graphical_style',
              'keywords',
              'license_model',
              'max_dimensions',
              'orientation',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'summary_set',
              'thumb',
              'title',
            ],
            { default: undefined },
          ),
          {
            description:
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
          },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default page is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
        default: 10,
      }),
    ),
  }),
  getV3ArtistsImagesHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3ArtistsVideosQuery: t.Object({
    artist_name: t.Optional(
      t.Union([t.String({ description: 'Name of artist for desired images' }), t.Null()]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'id',
              'allowed_use',
              'alternative_ids',
              'artist',
              'asset_family',
              'asset_type',
              'call_for_image',
              'caption',
              'clip_length',
              'collection_id',
              'collection_code',
              'collection_name',
              'comp',
              'copyright',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'editorial_segments',
              'event_ids',
              'graphical_style',
              'keywords',
              'license_model',
              'max_dimensions',
              'orientation',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'summary_set',
              'thumb',
              'title',
            ],
            { default: undefined },
          ),
          {
            description:
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
          },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default page is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
        default: 10,
      }),
    ),
  }),
  getV3ArtistsVideosHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  putV3AssetChangesChangeSetsQuery: t.Object({
    channel_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
      }),
    ),
    batch_size: t.Optional(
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
                  'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  deleteV3AssetChangesChangeSetsByChangeSetIdParams: t.Object({
    'change-set-id': t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
    }),
  }),
  getV3AssetChangesChannelsResponse200: t.Array(ChannelSchema),
  postV3AssetLicensingByAssetIdParams: t.Object({
    assetId: t.Union([
      t.String({ description: 'Getty Images assetId - examples 520621493, 112301284' }),
      t.Null(),
    ]),
  }),
  postV3AssetLicensingByAssetIdHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3AssetManagementAssetsSendEventsQuery: t.Object({
    last_offset: t.Optional(
      t.Union([
        t.Date({
          description:
            'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
        }),
        t.Null(),
      ]),
    ),
    event_count: t.Optional(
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
                  'Specifies the number of events to return. Default is 50, maximum value is 100.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getV3AssetManagementAssetsSendEventsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3BoardsQuery: t.Object({
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Request results starting at a page number (default is 1).',
        default: 1,
      }),
    ),
    board_relationship: t.Optional(t.UnionEnum(['owned', 'invited'], { default: undefined })),
    sort_order: t.Optional(
      t.UnionEnum(
        [
          'date_last_updated_descending',
          'date_last_updated_ascending',
          'name_ascending',
          'name_decending',
        ],
        { default: undefined },
      ),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Request number of boards to return in each page. (default is 30).',
        default: 30,
      }),
    ),
  }),
  getV3BoardsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  postV3BoardsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3BoardsByBoard_idParams: t.Object({
    board_id: t.Union([
      t.String({ description: 'Retrieve details for a specific board.' }),
      t.Null(),
    ]),
  }),
  getV3BoardsByBoard_idHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  putV3BoardsByBoard_idParams: t.Object({
    board_id: t.Union([t.String({ description: 'Specify the board to update.' }), t.Null()]),
  }),
  putV3BoardsByBoard_idHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  deleteV3BoardsByBoard_idParams: t.Object({
    board_id: t.Union([t.String({ description: 'Specify the board to delete.' }), t.Null()]),
  }),
  deleteV3BoardsByBoard_idHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  putV3BoardsByBoard_idAssetsParams: t.Object({
    board_id: t.Union([t.String({ description: 'Specify the board to add assets to.' }), t.Null()]),
  }),
  putV3BoardsByBoard_idAssetsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  putV3BoardsByBoard_idAssetsBody: t.Union([
    t.Array(BoardAssetSchema, { description: 'List assets to add to the board.' }),
    t.Null(),
  ]),
  deleteV3BoardsByBoard_idAssetsParams: t.Object({
    board_id: t.Union([
      t.String({ description: 'Specify the board to remove assets from.' }),
      t.Null(),
    ]),
  }),
  deleteV3BoardsByBoard_idAssetsQuery: t.Object({
    asset_ids: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'List the assets to be removed from the board.' }),
        t.Null(),
      ]),
    ),
  }),
  deleteV3BoardsByBoard_idAssetsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  putV3BoardsByBoard_idAssetsByAsset_idParams: t.Object({
    board_id: t.Union([
      t.String({ description: 'Specify the board to add an asset to.' }),
      t.Null(),
    ]),
    asset_id: t.Union([
      t.String({
        description:
          "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
      }),
      t.Null(),
    ]),
  }),
  putV3BoardsByBoard_idAssetsByAsset_idHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  deleteV3BoardsByBoard_idAssetsByAsset_idParams: t.Object({
    board_id: t.Union([
      t.String({ description: 'Specify the board to remove an asset from.' }),
      t.Null(),
    ]),
    asset_id: t.Union([
      t.String({ description: 'Specify the asset to remove from the board.' }),
      t.Null(),
    ]),
  }),
  deleteV3BoardsByBoard_idAssetsByAsset_idHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3BoardsByBoard_idCommentsParams: t.Object({
    board_id: t.Union([
      t.String({ description: 'Specify the board to retrieve comments from.' }),
      t.Null(),
    ]),
  }),
  getV3BoardsByBoard_idCommentsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  postV3BoardsByBoard_idCommentsParams: t.Object({
    board_id: t.Union([
      t.String({ description: 'Specify the board to add a comment to.' }),
      t.Null(),
    ]),
  }),
  postV3BoardsByBoard_idCommentsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  deleteV3BoardsByBoard_idCommentsByComment_idParams: t.Object({
    board_id: t.Union([
      t.String({ description: 'Specify the board containing the comment to delete.' }),
      t.Null(),
    ]),
    comment_id: t.Union([t.String({ description: 'Specify the comment to delete.' }), t.Null()]),
  }),
  deleteV3BoardsByBoard_idCommentsByComment_idHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3CollectionsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3CountriesHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3CustomersCurrentHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3DownloadsQuery: t.Object({
    date_from: t.Optional(
      t.Union([
        t.Date({
          description:
            'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
        }),
        t.Null(),
      ]),
    ),
    date_to: t.Optional(
      t.Union([
        t.Date({
          description:
            'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
        }),
        t.Null(),
      ]),
    ),
    use_time: t.Optional(
      t.Boolean({
        description:
          'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
        default: false,
      }),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
    product_type: t.Optional(
      t.UnionEnum(
        [
          'easyaccess',
          'editorialsubscription',
          'imagepack',
          'premiumaccess',
          'royaltyfreesubscription',
          'creditpack',
        ],
        { default: undefined },
      ),
    ),
    company_downloads: t.Optional(
      t.Boolean({
        description:
          'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        default: false,
      }),
    ),
  }),
  getV3DownloadsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  postV3DownloadsImagesByIdParams: t.Object({
    id: t.Union([
      t.String({
        description:
          '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
      }),
      t.Null(),
    ]),
  }),
  postV3DownloadsImagesByIdQuery: t.Object({
    auto_download: t.Optional(
      t.Boolean({
        description:
          '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
        default: true,
      }),
    ),
    file_type: t.Optional(t.UnionEnum(['eps', 'jpg'], { default: undefined })),
    height: t.Optional(
      t.Union([
        t.String({
          description:
            '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
        }),
        t.Null(),
      ]),
    ),
    product_id: t.Optional(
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
                  '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    product_type: t.Optional(
      t.UnionEnum(
        [
          'easyaccess',
          'editorialsubscription',
          'imagepack',
          'premiumaccess',
          'royaltyfreesubscription',
          'creditpack',
        ],
        { default: undefined },
      ),
    ),
    use_team_credits: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
                default: false,
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  postV3DownloadsImagesByIdHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  postV3DownloadsVideosByIdParams: t.Object({
    id: t.Union([
      t.String({
        description:
          '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
      }),
      t.Null(),
    ]),
  }),
  postV3DownloadsVideosByIdQuery: t.Object({
    auto_download: t.Optional(
      t.Boolean({
        description:
          '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
        default: false,
      }),
    ),
    size: t.Optional(
      t.Union([t.String({ description: 'Specifies the size to be downloaded.' }), t.Null()]),
    ),
    product_id: t.Optional(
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
                  '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    product_type: t.Optional(
      t.UnionEnum(
        [
          'easyaccess',
          'editorialsubscription',
          'imagepack',
          'premiumaccess',
          'royaltyfreesubscription',
          'creditpack',
        ],
        { default: undefined },
      ),
    ),
    use_team_credits: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  postV3DownloadsVideosByIdHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3EventsQuery: t.Object({
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description: 'A comma separated list of event ids.',
        }),
        t.Null(),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'id',
              'child_event_count',
              'editorial_segments',
              'hero_image',
              'image_count',
              'location',
              'name',
              'start_date',
              'type',
            ],
            { default: undefined },
          ),
          { description: 'A comma separated list of fields to return in the response.' },
        ),
        t.Null(),
      ]),
    ),
  }),
  getV3EventsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3EventsByIdParams: t.Object({
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An event id.',
    }),
  }),
  getV3EventsByIdQuery: t.Object({
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'id',
              'child_event_count',
              'editorial_segments',
              'hero_image',
              'image_count',
              'location',
              'name',
              'start_date',
              'type',
            ],
            { default: undefined },
          ),
          { description: 'A comma separated list of fields to return in the response.' },
        ),
        t.Null(),
      ]),
    ),
  }),
  getV3EventsByIdHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3ImagesQuery: t.Object({
    ids: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
        }),
        t.Null(),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'allowed_use',
              'alternative_ids',
              'artist',
              'artist_title',
              'asset_family',
              'call_for_image',
              'caption',
              'city',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'country',
              'credit_line',
              'date_camera_shot',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_sizes',
              'download_product',
              'downloads',
              'editorial_segments',
              'editorial_source',
              'entity_details',
              'event_ids',
              'graphical_style',
              'id',
              'istock_collection',
              'istock_licenses',
              'keywords',
              'largest_downloads',
              'license_model',
              'links',
              'max_dimensions',
              'object_name',
              'orientation',
              'people',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'state_province',
              'summary_set',
              'thumb',
              'title',
              'uri_oembed',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  getV3ImagesHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3ImagesByIdParams: t.Object({
    id: t.Union([
      t.String({
        description: 'An image id. For more than one image please use the /v3/images endpoint.',
      }),
      t.Null(),
    ]),
  }),
  getV3ImagesByIdQuery: t.Object({
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'allowed_use',
              'alternative_ids',
              'artist',
              'artist_title',
              'asset_family',
              'call_for_image',
              'caption',
              'city',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'country',
              'credit_line',
              'date_camera_shot',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_sizes',
              'download_product',
              'downloads',
              'editorial_segments',
              'editorial_source',
              'entity_details',
              'event_ids',
              'graphical_style',
              'id',
              'istock_collection',
              'istock_licenses',
              'keywords',
              'largest_downloads',
              'license_model',
              'links',
              'max_dimensions',
              'object_name',
              'orientation',
              'people',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'state_province',
              'summary_set',
              'thumb',
              'title',
              'uri_oembed',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  getV3ImagesByIdHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3ImagesByIdDownloadhistoryParams: t.Object({
    id: t.Union([t.String({ description: 'An image id.' }), t.Null()]),
  }),
  getV3ImagesByIdDownloadhistoryQuery: t.Object({
    company_downloads: t.Optional(
      t.Boolean({
        description:
          'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
      }),
    ),
  }),
  getV3ImagesByIdDownloadhistoryHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3ImagesByIdSameSeriesParams: t.Object({
    id: t.Union([t.String({ description: 'Identifies an existing image' }), t.Null()]),
  }),
  getV3ImagesByIdSameSeriesQuery: t.Object({
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'accessrestriction',
              'allowed_use',
              'alternative_ids',
              'artist',
              'asset_family',
              'call_for_image',
              'caption',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_camera_shot',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'editorial_segments',
              'editorial_source',
              'entity_details',
              'event_ids',
              'graphical_style',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'max_dimensions',
              'orientation',
              'people',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'summary_set',
              'thumb',
              'title',
              'uri_oembed',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
  }),
  getV3ImagesByIdSameSeriesHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3ImagesByIdSimilarParams: t.Object({
    id: t.Union([t.String({ description: 'Identifies an existing image' }), t.Null()]),
  }),
  getV3ImagesByIdSimilarQuery: t.Object({
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'accessrestriction',
              'allowed_use',
              'alternative_ids',
              'artist',
              'asset_family',
              'call_for_image',
              'caption',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_camera_shot',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'editorial_segments',
              'editorial_source',
              'entity_details',
              'event_ids',
              'graphical_style',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'max_dimensions',
              'orientation',
              'people',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'summary_set',
              'thumb',
              'title',
              'uri_oembed',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
  }),
  getV3ImagesByIdSimilarHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3OrdersByIdParams: t.Object({
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An order id.',
    }),
  }),
  getV3OrdersByIdHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3ProductsQuery: t.Object({
    fields: t.Optional(
      t.Union([
        t.Array(t.Literal('download_requirements'), {
          description:
            'Comma separated list of fields. Allows product download requirements to be returned.',
        }),
        t.Null(),
      ]),
    ),
  }),
  getV3ProductsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3PurchasedAssetsQuery: t.Object({
    date_to: t.Optional(
      t.Union([
        t.Date({
          description:
            'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
        }),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default is 75, maximum page_size is 100.',
        default: 75,
      }),
    ),
    date_from: t.Optional(
      t.Union([
        t.Date({
          description:
            'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
        }),
        t.Null(),
      ]),
    ),
    company_purchases: t.Optional(
      t.Boolean({
        description:
          'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        default: false,
      }),
    ),
  }),
  getV3PurchasedAssetsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  putV3SearchByImageUploadsByFileNameParams: t.Object({
    'file-name': t.Union([t.String({ description: '' }), t.Null()]),
  }),
  getV3SearchEventsQuery: t.Object({
    editorial_segment: t.Optional(
      t.UnionEnum(['archival', 'entertainment', 'news', 'publicity', 'royalty', 'sport'], {
        default: undefined,
      }),
    ),
    date_from: t.Optional(
      t.Union([
        t.Date({
          description:
            'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
        }),
        t.Null(),
      ]),
    ),
    date_to: t.Optional(
      t.Union([
        t.Date({
          description:
            'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
        }),
        t.Null(),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'id',
              'child_event_count',
              'editorial_segments',
              'hero_image',
              'image_count',
              'keywords',
              'location',
              'name',
              'start_date',
              'type',
            ],
            { default: undefined },
          ),
          { description: "Specifies fields to return. Default set is 'id','name','start_date'." },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Request results starting at a page number (default is 1, maximum is 50).',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
    phrase: t.Optional(
      t.Union([
        t.String({ description: 'Filters to events related to this phrase', default: '' }),
        t.Null(),
      ]),
    ),
    sort_order: t.Optional(t.UnionEnum(['newest', 'oldest'], { default: undefined })),
  }),
  getV3SearchEventsHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
    'gi-country-code': t.Optional(
      t.String({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      }),
    ),
  }),
  getV3SearchImagesQuery: t.Object({
    age_of_people: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'newborn',
              'baby',
              'child',
              'teenager',
              'young_adult',
              'adult',
              'adults_only',
              'mature_adult',
              'senior_adult',
              '0-1_months',
              '2-5_months',
              '6-11_months',
              '12-17_months',
              '18-23_months',
              '2-3_years',
              '4-5_years',
              '6-7_years',
              '8-9_years',
              '10-11_years',
              '12-13_years',
              '14-15_years',
              '16-17_years',
              '18-19_years',
              '20-24_years',
              '20-29_years',
              '25-29_years',
              '30-34_years',
              '30-39_years',
              '35-39_years',
              '40-44_years',
              '40-49_years',
              '45-49_years',
              '50-54_years',
              '50-59_years',
              '55-59_years',
              '60-64_years',
              '60-69_years',
              '65-69_years',
              '70-79_years',
              '80-89_years',
              '90_plus_years',
              '100_over',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on the age of individuals in an image.' },
        ),
        t.Null(),
      ]),
    ),
    artists: t.Optional(
      t.Union([
        t.String({
          description:
            'Search for images by specific artists (free-text, comma-separated list of artists).',
        }),
        t.Null(),
      ]),
    ),
    collection_codes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
        }),
        t.Null(),
      ]),
    ),
    collections_filter_type: t.Optional(
      t.UnionEnum(['include', 'exclude'], { default: undefined }),
    ),
    color: t.Optional(
      t.Union([
        t.String({
          description:
            'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
        }),
        t.Null(),
      ]),
    ),
    compositions: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'abstract',
              'candid',
              'close_up',
              'copy_space',
              'cut_out',
              'full_frame',
              'full_length',
              'headshot',
              'looking_at_camera',
              'macro',
              'portrait',
              'sparse',
              'still_life',
              'three_quarter_length',
              'waist_up',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on image composition.' },
        ),
        t.Null(),
      ]),
    ),
    download_product: t.Optional(
      t.Union([
        t.String({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
        t.Null(),
      ]),
    ),
    embed_content_only: t.Optional(
      t.Boolean({
        description: 'Restrict search results to embeddable images. The default is false.',
        default: false,
      }),
    ),
    event_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description: 'Filter based on specific events',
        }),
        t.Null(),
      ]),
    ),
    ethnicity: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'black',
              'caucasian',
              'east_asian',
              'hispanic_latino',
              'japanese',
              'middle_eastern',
              'mixed_race_person',
              'multiethnic_group',
              'native_american_first_nations',
              'pacific_islander',
              'south_asian',
              'southeast_asian',
            ],
            { default: undefined },
          ),
          {
            description: 'Filter search results based on the ethnicity of individuals in an image.',
          },
        ),
        t.Null(),
      ]),
    ),
    exclude_nudity: t.Optional(
      t.Boolean({
        description: 'Excludes images containing nudity. The default is false.',
        default: false,
      }),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'accessrestriction',
              'allowed_use',
              'alternative_ids',
              'artist',
              'asset_family',
              'call_for_image',
              'caption',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_camera_shot',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'editorial_segments',
              'editorial_source',
              'entity_details',
              'event_ids',
              'graphical_style',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'max_dimensions',
              'orientation',
              'people',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'summary_set',
              'thumb',
              'title',
              'uri_oembed',
            ],
            { default: undefined },
          ),
          { description: "Specifies fields to return. Defaults to 'summary_set'." },
        ),
        t.Null(),
      ]),
    ),
    file_types: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['eps', 'jpg'], { default: undefined }), {
          description: 'Return only images having a specific file type.',
        }),
        t.Null(),
      ]),
    ),
    graphical_styles: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['fine_art', 'illustration', 'photography', 'vector'], {
            default: undefined,
          }),
          { description: 'Filter based on graphical style of the image.' },
        ),
        t.Null(),
      ]),
    ),
    graphical_styles_filter_type: t.Optional(
      t.UnionEnum(['include', 'exclude'], { default: undefined }),
    ),
    include_related_searches: t.Optional(
      t.Boolean({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
        default: false,
      }),
    ),
    keyword_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
        t.Null(),
      ]),
    ),
    minimum_size: t.Optional(
      t.UnionEnum(['x_small', 'small', 'medium', 'large', 'x_large', 'xx_large', 'vector'], {
        default: undefined,
      }),
    ),
    number_of_people: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['none', 'one', 'two', 'group'], { default: undefined }), {
          description: 'Filter based on the number of people in the image.',
        }),
        t.Null(),
      ]),
    ),
    orientations: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            ['horizontal', 'vertical', 'square', 'panoramic_horizontal', 'panoramic_vertical'],
            { default: undefined },
          ),
          { description: 'Return only images with selected aspect ratios.' },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Request results starting at a page number (default is 1).',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
    phrase: t.Optional(
      t.Union([t.String({ description: 'Search images using a search phrase.' }), t.Null()]),
    ),
    sort_order: t.Optional(
      t.UnionEnum(['best_match', 'most_popular', 'newest', 'random'], { default: undefined }),
    ),
    specific_people: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Return only images associated with specific people (using a comma-delimited list).',
        }),
        t.Null(),
      ]),
    ),
  }),
  getV3SearchImagesHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
    'gi-country-code': t.Optional(
      t.String({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      }),
    ),
  }),
  getV3SearchImagesCreativeQuery: t.Object({
    age_of_people: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'newborn',
              'baby',
              'child',
              'teenager',
              'young_adult',
              'adult',
              'adults_only',
              'mature_adult',
              'senior_adult',
              '0-1_months',
              '2-5_months',
              '6-11_months',
              '12-17_months',
              '18-23_months',
              '2-3_years',
              '4-5_years',
              '6-7_years',
              '8-9_years',
              '10-11_years',
              '12-13_years',
              '14-15_years',
              '16-17_years',
              '18-19_years',
              '20-24_years',
              '20-29_years',
              '25-29_years',
              '30-34_years',
              '30-39_years',
              '35-39_years',
              '40-44_years',
              '40-49_years',
              '45-49_years',
              '50-54_years',
              '50-59_years',
              '55-59_years',
              '60-64_years',
              '60-69_years',
              '65-69_years',
              '70-79_years',
              '80-89_years',
              '90_plus_years',
              '100_over',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on the age of individuals in an image.' },
        ),
        t.Null(),
      ]),
    ),
    artists: t.Optional(
      t.Union([
        t.String({
          description:
            'Search for images by specific artists (free-text, comma-separated list of artists).',
        }),
        t.Null(),
      ]),
    ),
    collection_codes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
        }),
        t.Null(),
      ]),
    ),
    collections_filter_type: t.Optional(
      t.UnionEnum(['include', 'exclude'], { default: undefined }),
    ),
    color: t.Optional(
      t.Union([
        t.String({
          description:
            'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
        }),
        t.Null(),
      ]),
    ),
    compositions: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'abstract',
              'candid',
              'close_up',
              'copy_space',
              'cut_out',
              'full_frame',
              'full_length',
              'headshot',
              'looking_at_camera',
              'macro',
              'portrait',
              'sparse',
              'still_life',
              'three_quarter_length',
              'waist_up',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on image composition.' },
        ),
        t.Null(),
      ]),
    ),
    download_product: t.Optional(
      t.Union([
        t.String({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
        t.Null(),
      ]),
    ),
    embed_content_only: t.Optional(
      t.Boolean({
        description: 'Restrict search results to embeddable images. The default is false.',
        default: false,
      }),
    ),
    ethnicity: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'black',
              'caucasian',
              'east_asian',
              'hispanic_latino',
              'japanese',
              'middle_eastern',
              'mixed_race_person',
              'multiethnic_group',
              'native_american_first_nations',
              'pacific_islander',
              'south_asian',
              'southeast_asian',
            ],
            { default: undefined },
          ),
          {
            description: 'Filter search results based on the ethnicity of individuals in an image.',
          },
        ),
        t.Null(),
      ]),
    ),
    exclude_keyword_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
        }),
        t.Null(),
      ]),
    ),
    exclude_nudity: t.Optional(
      t.Boolean({
        description: 'Excludes images containing nudity. The default is false.',
        default: false,
      }),
    ),
    exclude_editorial_use_only: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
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
              'allowed_use',
              'alternative_ids',
              'artist',
              'asset_family',
              'call_for_image',
              'caption',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_camera_shot',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'graphical_style',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'max_dimensions',
              'orientation',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'summary_set',
              'thumb',
              'title',
              'uri_oembed',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          },
        ),
        t.Null(),
      ]),
    ),
    file_types: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['eps', 'jpg'], { default: undefined }), {
          description: 'Return only images having a specific file type.',
        }),
        t.Null(),
      ]),
    ),
    graphical_styles: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['fine_art', 'illustration', 'photography', 'vector'], {
            default: undefined,
          }),
          { description: 'Filter based on graphical style of the image.' },
        ),
        t.Null(),
      ]),
    ),
    graphical_styles_filter_type: t.Optional(
      t.UnionEnum(['include', 'exclude'], { default: undefined }),
    ),
    include_related_searches: t.Optional(
      t.Boolean({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
        default: false,
      }),
    ),
    keyword_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
        t.Null(),
      ]),
    ),
    minimum_size: t.Optional(
      t.UnionEnum(['x_small', 'small', 'medium', 'large', 'x_large', 'xx_large', 'vector'], {
        default: undefined,
      }),
    ),
    number_of_people: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['none', 'one', 'two', 'group'], { default: undefined }), {
          description: 'Filter based on the number of people in the image.',
        }),
        t.Null(),
      ]),
    ),
    orientations: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            ['horizontal', 'vertical', 'square', 'panoramic_horizontal', 'panoramic_vertical'],
            { default: undefined },
          ),
          { description: 'Return only images with selected aspect ratios.' },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Request results starting at a page number (default is 1).',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
    phrase: t.Optional(
      t.Union([
        t.String({ description: 'Search images using a search phrase.', default: '' }),
        t.Null(),
      ]),
    ),
    safe_search: t.Optional(
      t.Boolean({
        description:
          'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
        default: false,
      }),
    ),
    sort_order: t.Optional(
      t.UnionEnum(['best_match', 'most_popular', 'newest', 'random'], { default: undefined }),
    ),
    facet_fields: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['artists', 'locations'], { default: undefined }), {
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        }),
        t.Null(),
      ]),
    ),
    include_facets: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    facet_max_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        default: 300,
      }),
    ),
  }),
  getV3SearchImagesCreativeHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
    'gi-country-code': t.Optional(
      t.String({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      }),
    ),
  }),
  getV3SearchImagesCreativeByImageQuery: t.Object({
    asset_id: t.Optional(
      t.Union([
        t.String({ description: 'Specifies the Getty image id to use in the search.' }),
        t.Null(),
      ]),
    ),
    exclude_editorial_use_only: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    facet_fields: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['artists', 'locations'], { default: undefined }), {
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
        }),
        t.Null(),
      ]),
    ),
    facet_max_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        default: 300,
      }),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'allowed_use',
              'alternative_ids',
              'artist',
              'asset_family',
              'call_for_image',
              'caption',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_camera_shot',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'graphical_style',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'max_dimensions',
              'orientation',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'summary_set',
              'thumb',
              'title',
              'uri_oembed',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          },
        ),
        t.Null(),
      ]),
    ),
    image_url: t.Optional(
      t.Union([
        t.String({ description: 'Specifies the location of the image to use in the search.' }),
        t.Null(),
      ]),
    ),
    include_facets: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Request results starting at a page number (default is 1).',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
    product_types: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
        t.Null(),
      ]),
    ),
  }),
  getV3SearchImagesCreativeByImageHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
    'gi-country-code': t.Optional(
      t.String({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      }),
    ),
  }),
  getV3SearchImagesEditorialQuery: t.Object({
    age_of_people: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'newborn',
              'baby',
              'child',
              'teenager',
              'young_adult',
              'adult',
              'adults_only',
              'mature_adult',
              'senior_adult',
              '0-1_months',
              '2-5_months',
              '6-11_months',
              '12-17_months',
              '18-23_months',
              '2-3_years',
              '4-5_years',
              '6-7_years',
              '8-9_years',
              '10-11_years',
              '12-13_years',
              '14-15_years',
              '16-17_years',
              '18-19_years',
              '20-24_years',
              '20-29_years',
              '25-29_years',
              '30-34_years',
              '30-39_years',
              '35-39_years',
              '40-44_years',
              '40-49_years',
              '45-49_years',
              '50-54_years',
              '50-59_years',
              '55-59_years',
              '60-64_years',
              '60-69_years',
              '65-69_years',
              '70-79_years',
              '80-89_years',
              '90_plus_years',
              '100_over',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on the age of individuals in an image.' },
        ),
        t.Null(),
      ]),
    ),
    artists: t.Optional(
      t.Union([
        t.String({
          description:
            'Search for images by specific artists (free-text, comma-separated list of artists).',
        }),
        t.Null(),
      ]),
    ),
    collection_codes: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
        }),
        t.Null(),
      ]),
    ),
    collections_filter_type: t.Optional(
      t.UnionEnum(['include', 'exclude'], { default: undefined }),
    ),
    compositions: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'abstract',
              'candid',
              'close_up',
              'copy_space',
              'cut_out',
              'full_frame',
              'full_length',
              'headshot',
              'looking_at_camera',
              'macro',
              'portrait',
              'sparse',
              'still_life',
              'three_quarter_length',
              'waist_up',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on image composition.' },
        ),
        t.Null(),
      ]),
    ),
    date_from: t.Optional(
      t.Union([
        t.Date({
          description:
            'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
        }),
        t.Null(),
      ]),
    ),
    date_to: t.Optional(
      t.Union([
        t.Date({
          description:
            'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
        }),
        t.Null(),
      ]),
    ),
    download_product: t.Optional(
      t.Union([
        t.String({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
        t.Null(),
      ]),
    ),
    editorial_segments: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['archival', 'entertainment', 'news', 'publicity', 'royalty', 'sport'], {
            default: undefined,
          }),
          { description: 'Return only events with a matching editorial segment.' },
        ),
        t.Null(),
      ]),
    ),
    embed_content_only: t.Optional(
      t.Boolean({
        description: 'Restrict search results to embeddable images. The default is false.',
        default: false,
      }),
    ),
    ethnicity: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'black',
              'caucasian',
              'east_asian',
              'hispanic_latino',
              'japanese',
              'middle_eastern',
              'mixed_race_person',
              'multiethnic_group',
              'native_american_first_nations',
              'pacific_islander',
              'south_asian',
              'southeast_asian',
            ],
            { default: undefined },
          ),
          {
            description: 'Filter search results based on the ethnicity of individuals in an image.',
          },
        ),
        t.Null(),
      ]),
    ),
    event_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description: 'Filter based on specific events',
        }),
        t.Null(),
      ]),
    ),
    exclude_keyword_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
        }),
        t.Null(),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'allowed_use',
              'alternative_ids',
              'artist',
              'asset_family',
              'call_for_image',
              'caption',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_camera_shot',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'editorial_segments',
              'editorial_source',
              'event_ids',
              'graphical_style',
              'id',
              'keywords',
              'largest_downloads',
              'license_model',
              'max_dimensions',
              'orientation',
              'people',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'summary_set',
              'thumb',
              'title',
              'uri_oembed',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          },
        ),
        t.Null(),
      ]),
    ),
    file_types: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['eps', 'jpg'], { default: undefined }), {
          description: 'Return only images having a specific file type.',
        }),
        t.Null(),
      ]),
    ),
    graphical_styles: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['photography', 'illustration', 'vector'], { default: undefined }), {
          description: 'Filter based on graphical style of the image.',
        }),
        t.Null(),
      ]),
    ),
    graphical_styles_filter_type: t.Optional(
      t.UnionEnum(['include', 'exclude'], { default: undefined }),
    ),
    include_related_searches: t.Optional(
      t.Boolean({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
        default: false,
      }),
    ),
    keyword_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
        t.Null(),
      ]),
    ),
    minimum_size: t.Optional(
      t.UnionEnum(['x_small', 'small', 'medium', 'large', 'x_large', 'xx_large', 'vector'], {
        default: undefined,
      }),
    ),
    number_of_people: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['none', 'one', 'two', 'group'], { default: undefined }), {
          description: 'Filter based on the number of people in the image.',
        }),
        t.Null(),
      ]),
    ),
    orientations: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            ['horizontal', 'vertical', 'square', 'panoramic_horizontal', 'panoramic_vertical'],
            { default: undefined },
          ),
          { description: 'Return only images with selected aspect ratios.' },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Request results starting at a page number (default is 1).',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
    phrase: t.Optional(
      t.Union([t.String({ description: 'Search images using a search phrase.' }), t.Null()]),
    ),
    sort_order: t.Optional(
      t.UnionEnum(['best_match', 'most_popular', 'newest', 'oldest', 'random'], {
        default: undefined,
      }),
    ),
    specific_people: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Return only images associated with specific people (using a comma-delimited list).',
        }),
        t.Null(),
      ]),
    ),
    minimum_quality_rank: t.Optional(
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
                  'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    facet_fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['artists', 'events', 'locations', 'specific_people'], {
            default: undefined,
          }),
          {
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          },
        ),
        t.Null(),
      ]),
    ),
    include_facets: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    facet_max_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        default: 300,
      }),
    ),
  }),
  getV3SearchImagesEditorialHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
    'gi-country-code': t.Optional(
      t.String({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      }),
    ),
  }),
  getV3SearchVideosCreativeQuery: t.Object({
    age_of_people: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'newborn',
              'baby',
              'child',
              'teenager',
              'young_adult',
              'adult',
              'adults_only',
              'mature_adult',
              'senior_adult',
              '0-1_months',
              '2-5_months',
              '6-11_months',
              '12-17_months',
              '18-23_months',
              '2-3_years',
              '4-5_years',
              '6-7_years',
              '8-9_years',
              '10-11_years',
              '12-13_years',
              '14-15_years',
              '16-17_years',
              '18-19_years',
              '20-24_years',
              '20-29_years',
              '25-29_years',
              '30-34_years',
              '30-39_years',
              '35-39_years',
              '40-44_years',
              '40-49_years',
              '45-49_years',
              '50-54_years',
              '50-59_years',
              '55-59_years',
              '60-64_years',
              '60-69_years',
              '65-69_years',
              '70-79_years',
              '80-89_years',
              '90_plus_years',
              '100_over',
            ],
            { default: undefined },
          ),
          { description: 'Provides filtering according to the age of individuals in a video.' },
        ),
        t.Null(),
      ]),
    ),
    artists: t.Optional(
      t.Union([
        t.String({
          description:
            'Search for videos by specific artists (free-text, comma-separated list of artists).',
        }),
        t.Null(),
      ]),
    ),
    aspect_ratios: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['16:9', '9:16', '3:4', '4:3', '4:5', '2:1', '17:9', '9:17'], {
            default: undefined,
          }),
          { description: 'Search for videos by specific aspect ratios.' },
        ),
        t.Null(),
      ]),
    ),
    collection_codes: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Provides filtering by collection code.' }),
        t.Null(),
      ]),
    ),
    collections_filter_type: t.Optional(
      t.UnionEnum(['include', 'exclude'], { default: undefined }),
    ),
    compositions: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'abstract',
              'candid',
              'close_up',
              'copy_space',
              'cut_out',
              'full_frame',
              'full_length',
              'headshot',
              'looking_at_camera',
              'macro',
              'portrait',
              'sparse',
              'still_life',
              'three_quarter_length',
              'waist_up',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on video composition.' },
        ),
        t.Null(),
      ]),
    ),
    download_product: t.Optional(
      t.Union([
        t.String({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
        t.Null(),
      ]),
    ),
    exclude_nudity: t.Optional(
      t.Boolean({
        description: 'Excludes videos containing nudity. The default is false.',
        default: false,
      }),
    ),
    exclude_editorial_use_only: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    exclude_keyword_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
        }),
        t.Null(),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'allowed_use',
              'artist',
              'aspect_ratio',
              'asset_family',
              'call_for_image',
              'caption',
              'clip_length',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'era',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'mastered_to',
              'object_name',
              'orientation',
              'originally_shot_on',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'shot_speed',
              'summary_set',
              'thumb',
              'title',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          },
        ),
        t.Null(),
      ]),
    ),
    format_available: t.Optional(t.UnionEnum(['sd', 'hd', '4k', 'hd_web'], { default: undefined })),
    frame_rates: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['23.98', '24', '25', '29.97', '30', '50', '59.94', '60'], {
            default: undefined,
          }),
          { description: 'Provides filtering by video frame rate (frames/second).' },
        ),
        t.Null(),
      ]),
    ),
    image_techniques: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'realtime',
              'time_lapse',
              'slow_motion',
              'color',
              'black_and_white',
              'animation',
              'selective_focus',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on image technique.' },
        ),
        t.Null(),
      ]),
    ),
    include_related_searches: t.Optional(
      t.Boolean({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
        default: false,
      }),
    ),
    keyword_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
        t.Null(),
      ]),
    ),
    license_models: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['rightsready', 'royaltyfree'], { default: undefined }), {
          description: 'Specifies the video licensing model(s).',
        }),
        t.Null(),
      ]),
    ),
    orientations: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['horizontal', 'vertical'], { default: undefined }), {
          description: 'Return only videos with selected orientations.',
        }),
        t.Null(),
      ]),
    ),
    min_clip_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Provides filtering by minimum length of video clip, in seconds',
        default: 0,
      }),
    ),
    max_clip_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Provides filtering by maximum length of video, in seconds',
        default: 0,
      }),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
    phrase: t.Optional(
      t.Union([t.String({ description: 'Free-text search query.', default: '' }), t.Null()]),
    ),
    safe_search: t.Optional(
      t.Boolean({
        description:
          'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
        default: false,
      }),
    ),
    sort_order: t.Optional(
      t.UnionEnum(['best_match', 'most_popular', 'newest', 'random'], { default: undefined }),
    ),
    release_status: t.Optional(
      t.UnionEnum(['release_not_important', 'fully_released'], { default: undefined }),
    ),
    facet_fields: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['artists', 'locations'], { default: undefined }), {
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        }),
        t.Null(),
      ]),
    ),
    facet_max_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        default: 300,
      }),
    ),
    include_facets: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    viewpoints: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'lockdown',
              'panning',
              'tracking_shot',
              'aerial_view',
              'high_angle_view',
              'low_angle_view',
              'tilt',
              'point_of_view',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on viewpoint.' },
        ),
        t.Null(),
      ]),
    ),
  }),
  getV3SearchVideosCreativeHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
    'gi-country-code': t.Optional(
      t.String({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      }),
    ),
  }),
  getV3SearchVideosCreativeByImageQuery: t.Object({
    asset_id: t.Optional(
      t.Union([
        t.String({ description: 'Specifies the Getty video id to use in the search.' }),
        t.Null(),
      ]),
    ),
    exclude_editorial_use_only: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    facet_fields: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['artists', 'locations'], { default: undefined }), {
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
        }),
        t.Null(),
      ]),
    ),
    facet_max_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        default: 300,
      }),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'allowed_use',
              'artist',
              'aspect_ratio',
              'asset_family',
              'call_for_image',
              'caption',
              'clip_length',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'era',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'mastered_to',
              'object_name',
              'orientation',
              'originally_shot_on',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'shot_speed',
              'summary_set',
              'thumb',
              'title',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          },
        ),
        t.Null(),
      ]),
    ),
    image_url: t.Optional(
      t.Union([
        t.String({ description: 'Specifies the location of the image to use in the search.' }),
        t.Null(),
      ]),
    ),
    include_facets: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Request results starting at a page number (default is 1).',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
    product_types: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
        t.Null(),
      ]),
    ),
  }),
  getV3SearchVideosCreativeByImageHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
    'gi-country-code': t.Optional(
      t.String({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      }),
    ),
  }),
  getV3SearchVideosEditorialQuery: t.Object({
    age_of_people: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'newborn',
              'baby',
              'child',
              'teenager',
              'young_adult',
              'adult',
              'adults_only',
              'mature_adult',
              'senior_adult',
              '0-1_months',
              '2-5_months',
              '6-11_months',
              '12-17_months',
              '18-23_months',
              '2-3_years',
              '4-5_years',
              '6-7_years',
              '8-9_years',
              '10-11_years',
              '12-13_years',
              '14-15_years',
              '16-17_years',
              '18-19_years',
              '20-24_years',
              '20-29_years',
              '25-29_years',
              '30-34_years',
              '30-39_years',
              '35-39_years',
              '40-44_years',
              '40-49_years',
              '45-49_years',
              '50-54_years',
              '50-59_years',
              '55-59_years',
              '60-64_years',
              '60-69_years',
              '65-69_years',
              '70-79_years',
              '80-89_years',
              '90_plus_years',
              '100_over',
            ],
            { default: undefined },
          ),
          { description: 'Provides filtering according to the age of individuals in a video.' },
        ),
        t.Null(),
      ]),
    ),
    artists: t.Optional(
      t.Union([
        t.String({
          description:
            'Search for videos by specific artists (free-text, comma-separated list of artists).',
        }),
        t.Null(),
      ]),
    ),
    aspect_ratios: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['16:9', '9:16', '3:4', '4:3', '4:5', '2:1', '17:9', '9:17'], {
            default: undefined,
          }),
          { description: 'Search for videos by specific aspect ratios.' },
        ),
        t.Null(),
      ]),
    ),
    collection_codes: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Provides filtering by collection code.' }),
        t.Null(),
      ]),
    ),
    collections_filter_type: t.Optional(
      t.UnionEnum(['include', 'exclude'], { default: undefined }),
    ),
    compositions: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'abstract',
              'candid',
              'close_up',
              'copy_space',
              'cut_out',
              'full_frame',
              'full_length',
              'headshot',
              'looking_at_camera',
              'macro',
              'portrait',
              'sparse',
              'still_life',
              'three_quarter_length',
              'waist_up',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on video composition.' },
        ),
        t.Null(),
      ]),
    ),
    download_product: t.Optional(
      t.Union([
        t.String({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
        t.Null(),
      ]),
    ),
    editorial_video_types: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['raw', 'produced'], { default: undefined }), {
          description: 'Allows filtering by types of video.',
        }),
        t.Null(),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'allowed_use',
              'artist',
              'aspect_ratio',
              'asset_family',
              'call_for_image',
              'caption',
              'clip_length',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'editorial_segments',
              'era',
              'event_ids',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'mastered_to',
              'object_name',
              'orientation',
              'originally_shot_on',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'shot_speed',
              'source',
              'summary_set',
              'thumb',
              'title',
              'istock_licenses',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          },
        ),
        t.Null(),
      ]),
    ),
    format_available: t.Optional(t.UnionEnum(['sd', 'hd', '4k', 'hd_web'], { default: undefined })),
    frame_rates: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['23.98', '24', '25', '29.97', '30', '50', '59.94', '60'], {
            default: undefined,
          }),
          { description: 'Provides filtering by video frame rate (frames/second).' },
        ),
        t.Null(),
      ]),
    ),
    image_techniques: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'realtime',
              'time_lapse',
              'slow_motion',
              'color',
              'black_and_white',
              'animation',
              'selective_focus',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on image technique.' },
        ),
        t.Null(),
      ]),
    ),
    include_related_searches: t.Optional(
      t.Boolean({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
        default: false,
      }),
    ),
    keyword_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          description:
            'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
        t.Null(),
      ]),
    ),
    min_clip_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Provides filtering by minimum length of video clip, in seconds',
        default: 0,
      }),
    ),
    max_clip_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Provides filtering by maximum length of video clip, in seconds',
        default: 0,
      }),
    ),
    orientations: t.Optional(
      t.Union([
        t.Array(t.UnionEnum(['horizontal', 'vertical'], { default: undefined }), {
          description: 'Return only videos with selected orientations.',
        }),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
    phrase: t.Optional(
      t.Union([t.String({ description: 'Free-text search query.', default: '' }), t.Null()]),
    ),
    sort_order: t.Optional(
      t.UnionEnum(['best_match', 'most_popular', 'newest', 'oldest', 'random'], {
        default: undefined,
      }),
    ),
    specific_people: t.Optional(
      t.Union([
        t.Array(t.String(), { description: "Allows filtering by specific peoples' names." }),
        t.Null(),
      ]),
    ),
    release_status: t.Optional(
      t.UnionEnum(['release_not_important', 'fully_released'], { default: undefined }),
    ),
    facet_fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['artists', 'events', 'locations', 'specific_people'], {
            default: undefined,
          }),
          {
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          },
        ),
        t.Null(),
      ]),
    ),
    include_facets: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    facet_max_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        default: 300,
      }),
    ),
    viewpoints: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'lockdown',
              'panning',
              'tracking_shot',
              'aerial_view',
              'high_angle_view',
              'low_angle_view',
              'tilt',
              'point_of_view',
            ],
            { default: undefined },
          ),
          { description: 'Filter based on viewpoint.' },
        ),
        t.Null(),
      ]),
    ),
  }),
  getV3SearchVideosEditorialHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
    'gi-country-code': t.Optional(
      t.String({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      }),
    ),
  }),
  putV3UsageBatchesByIdParams: t.Object({
    id: t.Union([
      t.String({ description: 'Specifies a unique batch transaction id to identify the report.' }),
      t.Null(),
    ]),
  }),
  getV3VideosQuery: t.Object({
    ids: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
        }),
        t.Null(),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'id',
              'allowed_use',
              'artist',
              'asset_family',
              'call_for_image',
              'caption',
              'city',
              'clip_length',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'country',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_sizes',
              'download_product',
              'downloads',
              'editorial_segments',
              'entity_details',
              'era',
              'event_ids',
              'istock_collection',
              'istock_licenses',
              'key_frames',
              'keywords',
              'license_model',
              'mastered_to',
              'object_name',
              'orientation',
              'originally_shot_on',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'shot_speed',
              'source',
              'state_province',
              'summary_set',
              'thumb',
              'title',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  getV3VideosHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3VideosByIdParams: t.Object({
    id: t.Union([
      t.String({
        description: 'A video id. For more than one video please use the /v3/video endpoint.',
      }),
      t.Null(),
    ]),
  }),
  getV3VideosByIdQuery: t.Object({
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'id',
              'allowed_use',
              'artist',
              'asset_family',
              'call_for_image',
              'caption',
              'city',
              'clip_length',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'country',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_sizes',
              'download_product',
              'downloads',
              'editorial_segments',
              'entity_details',
              'era',
              'event_ids',
              'istock_collection',
              'istock_licenses',
              'key_frames',
              'keywords',
              'license_model',
              'mastered_to',
              'object_name',
              'orientation',
              'originally_shot_on',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'shot_speed',
              'source',
              'state_province',
              'summary_set',
              'thumb',
              'title',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          },
        ),
        t.Null(),
      ]),
    ),
  }),
  getV3VideosByIdHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3VideosByIdDownloadhistoryParams: t.Object({
    id: t.Union([t.String({ description: 'A video id.' }), t.Null()]),
  }),
  getV3VideosByIdDownloadhistoryQuery: t.Object({
    company_downloads: t.Optional(
      t.Boolean({
        description:
          'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
      }),
    ),
  }),
  getV3VideosByIdDownloadhistoryHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3VideosByIdSameSeriesParams: t.Object({
    id: t.Union([t.String({ description: 'Identifies an existing video' }), t.Null()]),
  }),
  getV3VideosByIdSameSeriesQuery: t.Object({
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'allowed_use',
              'artist',
              'aspect_ratio',
              'asset_family',
              'call_for_image',
              'caption',
              'clip_length',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'editorial_segments',
              'entity_details',
              'era',
              'event_ids',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'mastered_to',
              'orientation',
              'originally_shot_on',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'shot_speed',
              'source',
              'summary_set',
              'thumb',
              'title',
              'istock_licenses',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
  }),
  getV3VideosByIdSameSeriesHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
  getV3VideosByIdSimilarParams: t.Object({
    id: t.Union([t.String({ description: 'A video id.' }), t.Null()]),
  }),
  getV3VideosByIdSimilarQuery: t.Object({
    fields: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'allowed_use',
              'artist',
              'aspect_ratio',
              'asset_family',
              'call_for_image',
              'caption',
              'clip_length',
              'collection_code',
              'collection_id',
              'collection_name',
              'color_type',
              'comp',
              'copyright',
              'date_created',
              'date_submitted',
              'detail_set',
              'display_set',
              'download_product',
              'download_sizes',
              'editorial_segments',
              'entity_details',
              'era',
              'event_ids',
              'id',
              'istock_collection',
              'keywords',
              'largest_downloads',
              'license_model',
              'mastered_to',
              'orientation',
              'originally_shot_on',
              'preview',
              'product_types',
              'quality_rank',
              'referral_destinations',
              'shot_speed',
              'source',
              'summary_set',
              'thumb',
              'title',
              'istock_licenses',
            ],
            { default: undefined },
          ),
          {
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          },
        ),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Identifies page to return. Default is 1.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies page size. Default is 30, maximum page_size is 100.',
        default: 30,
      }),
    ),
  }),
  getV3VideosByIdSimilarHeaders: t.Object({
    'accept-language': t.Optional(
      t.String({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      }),
    ),
  }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
