import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AcquireAssetLicensesRequestSchema,
  AffiliateSearchStyleSchema,
  AgeOfPeopleFilterTypeSchema,
  ArtistsImageSearchFieldValuesSchema,
  ArtistsVideoSearchFieldValuesSchema,
  AssociatedVideoDetailFieldValuesSchema,
  BlendedImageSortOrderSchema,
  BoardAssetSchema,
  BoardInfoSchema,
  BoardRelationshipSchema,
  BoardSortOrderSchema,
  CollectionsFilterTypeSchema,
  CommentRequestSchema,
  CompositionsFilterTypeSchema,
  CreateImageSearchFacetsFieldsSchema,
  CreateVideoSearchFacetsFieldsSchema,
  CreativeImageSortOrderSchema,
  CreativeImagesFieldValuesSchema,
  CreativeVideoSortOrderSchema,
  CreativeVideosFieldValuesSchema,
  DownloadFileTypeSchema,
  EditorialGraphicalStyleSchema,
  EditorialImageSearchFacetsFieldsSchema,
  EditorialImagesFieldValuesSchema,
  EditorialSegmentContractSchema,
  EditorialVideoSearchFacetsFieldsSchema,
  EditorialVideoTypeSchema,
  EditorialVideosFieldValuesSchema,
  EthnicityFilterTypeSchema,
  EventDetailFieldValuesSchema,
  EventFieldValuesSchema,
  EventSearchSortOrderSchema,
  GraphicalStyleSchema,
  GraphicalStylesFilterTypeSchema,
  ImageDetailFieldValuesSchema,
  ImageOrientationRequestSchema,
  ImageTechniquesFilterTypeSchema,
  ImagesFieldValuesSchema,
  LicenseModelVideoRequestSchema,
  NumberOfPeopleFilterTypeSchema,
  PremiumAccessDownloadDataSchema,
  ProductFieldValuesSchema,
  ProductTypeForDownloadsSchema,
  ReleaseStatusSchema,
  SearchFileTypeSchema,
  SortOrderSchema,
  TeeShirtSizeSchema,
  VideoAspectRatioFilterTypeSchema,
  VideoDetailFieldValuesSchema,
  VideoFormatsRequestSchema,
  VideoFrameRatesSchema,
  VideoOrientationRequestSchema,
  ViewpointsFilterTypeSchema,
  ReportUsageBatchRequestSchema,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/affiliates/search/images',
    tbValidator(
      'query',
      Type.Object({
        phrase: Type.Optional(
          Type.Union([
            Type.String({ description: 'Search images using a search phrase.' }),
            Type.Null(),
          ]),
        ),
        style: Type.Optional(AffiliateSearchStyleSchema),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/affiliates/search/videos',
    tbValidator(
      'query',
      Type.Object({ phrase: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/artists/images',
    tbValidator(
      'query',
      Type.Object({
        artist_name: Type.Optional(
          Type.Union([
            Type.String({ description: 'Name of artist for desired images' }),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(ArtistsImageSearchFieldValuesSchema, {
              description:
                'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/artists/videos',
    tbValidator(
      'query',
      Type.Object({
        artist_name: Type.Optional(
          Type.Union([
            Type.String({ description: 'Name of artist for desired images' }),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(ArtistsVideoSearchFieldValuesSchema, {
              description:
                'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/asset-changes/change-sets',
    tbValidator(
      'query',
      Type.Object({
        channel_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        batch_size: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/asset-changes/change-sets/:change-set-id',
    tbValidator(
      'param',
      Type.Object({
        'change-set-id': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/asset-changes/channels', (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/asset-licensing/:assetId',
    tbValidator(
      'param',
      Type.Object({
        assetId: Type.Union([
          Type.String({ description: 'Getty Images assetId - examples 520621493, 112301284' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    tbValidator('json', AcquireAssetLicensesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/asset-management/assets/send-events',
    tbValidator(
      'query',
      Type.Object({
        last_offset: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
            }),
            Type.Null(),
          ]),
        ),
        event_count: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/boards',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        board_relationship: Type.Optional(BoardRelationshipSchema),
        sort_order: Type.Optional(BoardSortOrderSchema),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/boards',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    tbValidator('json', BoardInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/boards/:board_id',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Retrieve details for a specific board.' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/boards/:board_id',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Specify the board to update.' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    tbValidator('json', BoardInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Specify the board to delete.' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/boards/:board_id/assets',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Specify the board to add assets to.' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Array(BoardAssetSchema, { description: 'List assets to add to the board.' }),
        Type.Null(),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id/assets',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Specify the board to remove assets from.' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        asset_ids: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: 'List the assets to be removed from the board.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/boards/:board_id/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Specify the board to add an asset to.' }),
          Type.Null(),
        ]),
        asset_id: Type.Union([
          Type.String({
            description:
              "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
          }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id/assets/:asset_id',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Specify the board to remove an asset from.' }),
          Type.Null(),
        ]),
        asset_id: Type.Union([
          Type.String({ description: 'Specify the asset to remove from the board.' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/boards/:board_id/comments',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Specify the board to retrieve comments from.' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/boards/:board_id/comments',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Specify the board to add a comment to.' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    tbValidator('json', CommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id/comments/:comment_id',
    tbValidator(
      'param',
      Type.Object({
        board_id: Type.Union([
          Type.String({ description: 'Specify the board containing the comment to delete.' }),
          Type.Null(),
        ]),
        comment_id: Type.Union([
          Type.String({ description: 'Specify the comment to delete.' }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/collections',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/countries',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/customers/current',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/downloads',
    tbValidator(
      'query',
      Type.Object({
        date_from: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
            }),
            Type.Null(),
          ]),
        ),
        date_to: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
            }),
            Type.Null(),
          ]),
        ),
        use_time: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        product_type: Type.Optional(ProductTypeForDownloadsSchema),
        company_downloads: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/downloads/images/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([
          Type.String({
            description:
              '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
          }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        auto_download: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        file_type: Type.Optional(DownloadFileTypeSchema),
        height: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
            }),
            Type.Null(),
          ]),
        ),
        product_id: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        product_type: Type.Optional(ProductTypeForDownloadsSchema),
        use_team_credits: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    tbValidator('json', PremiumAccessDownloadDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/downloads/videos/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([
          Type.String({
            description:
              '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
          }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        auto_download: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        size: Type.Optional(
          Type.Union([
            Type.String({ description: 'Specifies the size to be downloaded.' }),
            Type.Null(),
          ]),
        ),
        product_id: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        product_type: Type.Optional(ProductTypeForDownloadsSchema),
        use_team_credits: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    tbValidator('json', PremiumAccessDownloadDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/events',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { description: 'A comma separated list of event ids.' },
            ),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(EventDetailFieldValuesSchema, {
              description: 'A comma separated list of fields to return in the response.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/events/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Array(EventDetailFieldValuesSchema, {
              description: 'A comma separated list of fields to return in the response.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
            }),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(ImageDetailFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([
          Type.String({
            description: 'An image id. For more than one image please use the /v3/images endpoint.',
          }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Array(ImageDetailFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id/downloadhistory',
    tbValidator(
      'param',
      Type.Object({ id: Type.Union([Type.String({ description: 'An image id.' }), Type.Null()]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        company_downloads: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id/same-series',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([Type.String({ description: 'Identifies an existing image' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Array(ImagesFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id/similar',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([Type.String({ description: 'Identifies an existing image' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Array(ImagesFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/orders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/products',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Array(ProductFieldValuesSchema, {
              description:
                'Comma separated list of fields. Allows product download requirements to be returned.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/purchased-assets',
    tbValidator(
      'query',
      Type.Object({
        date_to: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '75' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        date_from: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
            }),
            Type.Null(),
          ]),
        ),
        company_purchases: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/search/by-image/uploads/:file-name',
    tbValidator(
      'param',
      Type.Object({ 'file-name': Type.Union([Type.String({ description: '' }), Type.Null()]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/events',
    tbValidator(
      'query',
      Type.Object({
        editorial_segment: Type.Optional(EditorialSegmentContractSchema),
        date_from: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
            }),
            Type.Null(),
          ]),
        ),
        date_to: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
            }),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(EventFieldValuesSchema, {
              description: "Specifies fields to return. Default set is 'id','name','start_date'.",
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        phrase: Type.Optional(
          Type.Union([
            Type.String({ description: 'Filters to events related to this phrase', default: '' }),
            Type.Null(),
          ]),
        ),
        sort_order: Type.Optional(EventSearchSortOrderSchema),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
        'gi-country-code': Type.Optional(
          Type.String({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images',
    tbValidator(
      'query',
      Type.Object({
        age_of_people: Type.Optional(
          Type.Union([
            Type.Array(AgeOfPeopleFilterTypeSchema, {
              description: 'Filter based on the age of individuals in an image.',
            }),
            Type.Null(),
          ]),
        ),
        artists: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Search for images by specific artists (free-text, comma-separated list of artists).',
            }),
            Type.Null(),
          ]),
        ),
        collection_codes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
            }),
            Type.Null(),
          ]),
        ),
        collections_filter_type: Type.Optional(CollectionsFilterTypeSchema),
        color: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
            }),
            Type.Null(),
          ]),
        ),
        compositions: Type.Optional(
          Type.Union([
            Type.Array(CompositionsFilterTypeSchema, {
              description: 'Filter based on image composition.',
            }),
            Type.Null(),
          ]),
        ),
        download_product: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
            Type.Null(),
          ]),
        ),
        embed_content_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        event_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { description: 'Filter based on specific events' },
            ),
            Type.Null(),
          ]),
        ),
        ethnicity: Type.Optional(
          Type.Union([
            Type.Array(EthnicityFilterTypeSchema, {
              description:
                'Filter search results based on the ethnicity of individuals in an image.',
            }),
            Type.Null(),
          ]),
        ),
        exclude_nudity: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(ImagesFieldValuesSchema, {
              description: "Specifies fields to return. Defaults to 'summary_set'.",
            }),
            Type.Null(),
          ]),
        ),
        file_types: Type.Optional(
          Type.Union([
            Type.Array(SearchFileTypeSchema, {
              description: 'Return only images having a specific file type.',
            }),
            Type.Null(),
          ]),
        ),
        graphical_styles: Type.Optional(
          Type.Union([
            Type.Array(GraphicalStyleSchema, {
              description: 'Filter based on graphical style of the image.',
            }),
            Type.Null(),
          ]),
        ),
        graphical_styles_filter_type: Type.Optional(GraphicalStylesFilterTypeSchema),
        include_related_searches: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        keyword_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
              },
            ),
            Type.Null(),
          ]),
        ),
        minimum_size: Type.Optional(TeeShirtSizeSchema),
        number_of_people: Type.Optional(
          Type.Union([
            Type.Array(NumberOfPeopleFilterTypeSchema, {
              description: 'Filter based on the number of people in the image.',
            }),
            Type.Null(),
          ]),
        ),
        orientations: Type.Optional(
          Type.Union([
            Type.Array(ImageOrientationRequestSchema, {
              description: 'Return only images with selected aspect ratios.',
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        phrase: Type.Optional(
          Type.Union([
            Type.String({ description: 'Search images using a search phrase.' }),
            Type.Null(),
          ]),
        ),
        sort_order: Type.Optional(BlendedImageSortOrderSchema),
        specific_people: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Return only images associated with specific people (using a comma-delimited list).',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
        'gi-country-code': Type.Optional(
          Type.String({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images/creative',
    tbValidator(
      'query',
      Type.Object({
        age_of_people: Type.Optional(
          Type.Union([
            Type.Array(AgeOfPeopleFilterTypeSchema, {
              description: 'Filter based on the age of individuals in an image.',
            }),
            Type.Null(),
          ]),
        ),
        artists: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Search for images by specific artists (free-text, comma-separated list of artists).',
            }),
            Type.Null(),
          ]),
        ),
        collection_codes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
            }),
            Type.Null(),
          ]),
        ),
        collections_filter_type: Type.Optional(CollectionsFilterTypeSchema),
        color: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
            }),
            Type.Null(),
          ]),
        ),
        compositions: Type.Optional(
          Type.Union([
            Type.Array(CompositionsFilterTypeSchema, {
              description: 'Filter based on image composition.',
            }),
            Type.Null(),
          ]),
        ),
        download_product: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
            Type.Null(),
          ]),
        ),
        embed_content_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ethnicity: Type.Optional(
          Type.Union([
            Type.Array(EthnicityFilterTypeSchema, {
              description:
                'Filter search results based on the ethnicity of individuals in an image.',
            }),
            Type.Null(),
          ]),
        ),
        exclude_keyword_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
              },
            ),
            Type.Null(),
          ]),
        ),
        exclude_nudity: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_editorial_use_only: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(CreativeImagesFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
            Type.Null(),
          ]),
        ),
        file_types: Type.Optional(
          Type.Union([
            Type.Array(SearchFileTypeSchema, {
              description: 'Return only images having a specific file type.',
            }),
            Type.Null(),
          ]),
        ),
        graphical_styles: Type.Optional(
          Type.Union([
            Type.Array(GraphicalStyleSchema, {
              description: 'Filter based on graphical style of the image.',
            }),
            Type.Null(),
          ]),
        ),
        graphical_styles_filter_type: Type.Optional(GraphicalStylesFilterTypeSchema),
        include_related_searches: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        keyword_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
              },
            ),
            Type.Null(),
          ]),
        ),
        minimum_size: Type.Optional(TeeShirtSizeSchema),
        number_of_people: Type.Optional(
          Type.Union([
            Type.Array(NumberOfPeopleFilterTypeSchema, {
              description: 'Filter based on the number of people in the image.',
            }),
            Type.Null(),
          ]),
        ),
        orientations: Type.Optional(
          Type.Union([
            Type.Array(ImageOrientationRequestSchema, {
              description: 'Return only images with selected aspect ratios.',
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        phrase: Type.Optional(
          Type.Union([
            Type.String({ description: 'Search images using a search phrase.', default: '' }),
            Type.Null(),
          ]),
        ),
        safe_search: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_order: Type.Optional(CreativeImageSortOrderSchema),
        facet_fields: Type.Optional(
          Type.Union([
            Type.Array(CreateImageSearchFacetsFieldsSchema, {
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            }),
            Type.Null(),
          ]),
        ),
        include_facets: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        facet_max_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
        'gi-country-code': Type.Optional(
          Type.String({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images/creative/by-image',
    tbValidator(
      'query',
      Type.Object({
        asset_id: Type.Optional(
          Type.Union([
            Type.String({ description: 'Specifies the Getty image id to use in the search.' }),
            Type.Null(),
          ]),
        ),
        exclude_editorial_use_only: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        facet_fields: Type.Optional(
          Type.Union([
            Type.Array(CreateImageSearchFacetsFieldsSchema, {
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
            }),
            Type.Null(),
          ]),
        ),
        facet_max_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(CreativeImagesFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
            Type.Null(),
          ]),
        ),
        image_url: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Specifies the location of the image to use in the search.',
            }),
            Type.Null(),
          ]),
        ),
        include_facets: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        product_types: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
        'gi-country-code': Type.Optional(
          Type.String({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images/editorial',
    tbValidator(
      'query',
      Type.Object({
        age_of_people: Type.Optional(
          Type.Union([
            Type.Array(AgeOfPeopleFilterTypeSchema, {
              description: 'Filter based on the age of individuals in an image.',
            }),
            Type.Null(),
          ]),
        ),
        artists: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Search for images by specific artists (free-text, comma-separated list of artists).',
            }),
            Type.Null(),
          ]),
        ),
        collection_codes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
            }),
            Type.Null(),
          ]),
        ),
        collections_filter_type: Type.Optional(CollectionsFilterTypeSchema),
        compositions: Type.Optional(
          Type.Union([
            Type.Array(CompositionsFilterTypeSchema, {
              description: 'Filter based on image composition.',
            }),
            Type.Null(),
          ]),
        ),
        date_from: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
            }),
            Type.Null(),
          ]),
        ),
        date_to: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
            }),
            Type.Null(),
          ]),
        ),
        download_product: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
            Type.Null(),
          ]),
        ),
        editorial_segments: Type.Optional(
          Type.Union([
            Type.Array(EditorialSegmentContractSchema, {
              description: 'Return only events with a matching editorial segment.',
            }),
            Type.Null(),
          ]),
        ),
        embed_content_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ethnicity: Type.Optional(
          Type.Union([
            Type.Array(EthnicityFilterTypeSchema, {
              description:
                'Filter search results based on the ethnicity of individuals in an image.',
            }),
            Type.Null(),
          ]),
        ),
        event_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { description: 'Filter based on specific events' },
            ),
            Type.Null(),
          ]),
        ),
        exclude_keyword_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
              },
            ),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(EditorialImagesFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            }),
            Type.Null(),
          ]),
        ),
        file_types: Type.Optional(
          Type.Union([
            Type.Array(SearchFileTypeSchema, {
              description: 'Return only images having a specific file type.',
            }),
            Type.Null(),
          ]),
        ),
        graphical_styles: Type.Optional(
          Type.Union([
            Type.Array(EditorialGraphicalStyleSchema, {
              description: 'Filter based on graphical style of the image.',
            }),
            Type.Null(),
          ]),
        ),
        graphical_styles_filter_type: Type.Optional(GraphicalStylesFilterTypeSchema),
        include_related_searches: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        keyword_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
              },
            ),
            Type.Null(),
          ]),
        ),
        minimum_size: Type.Optional(TeeShirtSizeSchema),
        number_of_people: Type.Optional(
          Type.Union([
            Type.Array(NumberOfPeopleFilterTypeSchema, {
              description: 'Filter based on the number of people in the image.',
            }),
            Type.Null(),
          ]),
        ),
        orientations: Type.Optional(
          Type.Union([
            Type.Array(ImageOrientationRequestSchema, {
              description: 'Return only images with selected aspect ratios.',
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        phrase: Type.Optional(
          Type.Union([
            Type.String({ description: 'Search images using a search phrase.' }),
            Type.Null(),
          ]),
        ),
        sort_order: Type.Optional(SortOrderSchema),
        specific_people: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Return only images associated with specific people (using a comma-delimited list).',
            }),
            Type.Null(),
          ]),
        ),
        minimum_quality_rank: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        facet_fields: Type.Optional(
          Type.Union([
            Type.Array(EditorialImageSearchFacetsFieldsSchema, {
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            }),
            Type.Null(),
          ]),
        ),
        include_facets: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        facet_max_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
        'gi-country-code': Type.Optional(
          Type.String({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/videos/creative',
    tbValidator(
      'query',
      Type.Object({
        age_of_people: Type.Optional(
          Type.Union([
            Type.Array(AgeOfPeopleFilterTypeSchema, {
              description: 'Provides filtering according to the age of individuals in a video.',
            }),
            Type.Null(),
          ]),
        ),
        artists: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Search for videos by specific artists (free-text, comma-separated list of artists).',
            }),
            Type.Null(),
          ]),
        ),
        aspect_ratios: Type.Optional(
          Type.Union([
            Type.Array(VideoAspectRatioFilterTypeSchema, {
              description: 'Search for videos by specific aspect ratios.',
            }),
            Type.Null(),
          ]),
        ),
        collection_codes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Provides filtering by collection code.' }),
            Type.Null(),
          ]),
        ),
        collections_filter_type: Type.Optional(CollectionsFilterTypeSchema),
        compositions: Type.Optional(
          Type.Union([
            Type.Array(CompositionsFilterTypeSchema, {
              description: 'Filter based on video composition.',
            }),
            Type.Null(),
          ]),
        ),
        download_product: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
            Type.Null(),
          ]),
        ),
        exclude_nudity: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        exclude_editorial_use_only: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        exclude_keyword_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
              },
            ),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(CreativeVideosFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
            Type.Null(),
          ]),
        ),
        format_available: Type.Optional(VideoFormatsRequestSchema),
        frame_rates: Type.Optional(
          Type.Union([
            Type.Array(VideoFrameRatesSchema, {
              description: 'Provides filtering by video frame rate (frames/second).',
            }),
            Type.Null(),
          ]),
        ),
        image_techniques: Type.Optional(
          Type.Union([
            Type.Array(ImageTechniquesFilterTypeSchema, {
              description: 'Filter based on image technique.',
            }),
            Type.Null(),
          ]),
        ),
        include_related_searches: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        keyword_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
              },
            ),
            Type.Null(),
          ]),
        ),
        license_models: Type.Optional(
          Type.Union([
            Type.Array(LicenseModelVideoRequestSchema, {
              description: 'Specifies the video licensing model(s).',
            }),
            Type.Null(),
          ]),
        ),
        orientations: Type.Optional(
          Type.Union([
            Type.Array(VideoOrientationRequestSchema, {
              description: 'Return only videos with selected orientations.',
            }),
            Type.Null(),
          ]),
        ),
        min_clip_length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_clip_length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        phrase: Type.Optional(
          Type.Union([
            Type.String({ description: 'Free-text search query.', default: '' }),
            Type.Null(),
          ]),
        ),
        safe_search: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        sort_order: Type.Optional(CreativeVideoSortOrderSchema),
        release_status: Type.Optional(ReleaseStatusSchema),
        facet_fields: Type.Optional(
          Type.Union([
            Type.Array(CreateVideoSearchFacetsFieldsSchema, {
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            }),
            Type.Null(),
          ]),
        ),
        facet_max_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_facets: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        viewpoints: Type.Optional(
          Type.Union([
            Type.Array(ViewpointsFilterTypeSchema, { description: 'Filter based on viewpoint.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
        'gi-country-code': Type.Optional(
          Type.String({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/videos/creative/by-image',
    tbValidator(
      'query',
      Type.Object({
        asset_id: Type.Optional(
          Type.Union([
            Type.String({ description: 'Specifies the Getty video id to use in the search.' }),
            Type.Null(),
          ]),
        ),
        exclude_editorial_use_only: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        facet_fields: Type.Optional(
          Type.Union([
            Type.Array(CreateVideoSearchFacetsFieldsSchema, {
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
            }),
            Type.Null(),
          ]),
        ),
        facet_max_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(CreativeVideosFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
            Type.Null(),
          ]),
        ),
        image_url: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Specifies the location of the image to use in the search.',
            }),
            Type.Null(),
          ]),
        ),
        include_facets: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        product_types: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
        'gi-country-code': Type.Optional(
          Type.String({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/videos/editorial',
    tbValidator(
      'query',
      Type.Object({
        age_of_people: Type.Optional(
          Type.Union([
            Type.Array(AgeOfPeopleFilterTypeSchema, {
              description: 'Provides filtering according to the age of individuals in a video.',
            }),
            Type.Null(),
          ]),
        ),
        artists: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Search for videos by specific artists (free-text, comma-separated list of artists).',
            }),
            Type.Null(),
          ]),
        ),
        aspect_ratios: Type.Optional(
          Type.Union([
            Type.Array(VideoAspectRatioFilterTypeSchema, {
              description: 'Search for videos by specific aspect ratios.',
            }),
            Type.Null(),
          ]),
        ),
        collection_codes: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Provides filtering by collection code.' }),
            Type.Null(),
          ]),
        ),
        collections_filter_type: Type.Optional(CollectionsFilterTypeSchema),
        compositions: Type.Optional(
          Type.Union([
            Type.Array(CompositionsFilterTypeSchema, {
              description: 'Filter based on video composition.',
            }),
            Type.Null(),
          ]),
        ),
        download_product: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            }),
            Type.Null(),
          ]),
        ),
        editorial_video_types: Type.Optional(
          Type.Union([
            Type.Array(EditorialVideoTypeSchema, {
              description: 'Allows filtering by types of video.',
            }),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(EditorialVideosFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
            Type.Null(),
          ]),
        ),
        format_available: Type.Optional(VideoFormatsRequestSchema),
        frame_rates: Type.Optional(
          Type.Union([
            Type.Array(VideoFrameRatesSchema, {
              description: 'Provides filtering by video frame rate (frames/second).',
            }),
            Type.Null(),
          ]),
        ),
        image_techniques: Type.Optional(
          Type.Union([
            Type.Array(ImageTechniquesFilterTypeSchema, {
              description: 'Filter based on image technique.',
            }),
            Type.Null(),
          ]),
        ),
        include_related_searches: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        keyword_ids: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
              },
            ),
            Type.Null(),
          ]),
        ),
        min_clip_length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_clip_length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orientations: Type.Optional(
          Type.Union([
            Type.Array(VideoOrientationRequestSchema, {
              description: 'Return only videos with selected orientations.',
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        phrase: Type.Optional(
          Type.Union([
            Type.String({ description: 'Free-text search query.', default: '' }),
            Type.Null(),
          ]),
        ),
        sort_order: Type.Optional(SortOrderSchema),
        specific_people: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description: "Allows filtering by specific peoples' names.",
            }),
            Type.Null(),
          ]),
        ),
        release_status: Type.Optional(ReleaseStatusSchema),
        facet_fields: Type.Optional(
          Type.Union([
            Type.Array(EditorialVideoSearchFacetsFieldsSchema, {
              description:
                'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            }),
            Type.Null(),
          ]),
        ),
        include_facets: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        facet_max_count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        viewpoints: Type.Optional(
          Type.Union([
            Type.Array(ViewpointsFilterTypeSchema, { description: 'Filter based on viewpoint.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
        'gi-country-code': Type.Optional(
          Type.String({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/usage-batches/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([
          Type.String({
            description: 'Specifies a unique batch transaction id to identify the report.',
          }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator('json', ReportUsageBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
            }),
            Type.Null(),
          ]),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Array(VideoDetailFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([
          Type.String({
            description: 'A video id. For more than one video please use the /v3/video endpoint.',
          }),
          Type.Null(),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Array(VideoDetailFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id/downloadhistory',
    tbValidator(
      'param',
      Type.Object({ id: Type.Union([Type.String({ description: 'A video id.' }), Type.Null()]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        company_downloads: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id/same-series',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([Type.String({ description: 'Identifies an existing video' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Array(AssociatedVideoDetailFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id/similar',
    tbValidator(
      'param',
      Type.Object({ id: Type.Union([Type.String({ description: 'A video id.' }), Type.Null()]) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Array(AssociatedVideoDetailFieldValuesSchema, {
              description:
                "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            }),
            Type.Null(),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(
          Type.String({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
