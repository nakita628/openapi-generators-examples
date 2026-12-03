import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        phrase: z
          .string()
          .nullable()
          .meta({ description: 'Search images using a search phrase.' })
          .exactOptional(),
        style: AffiliateSearchStyleSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/affiliates/search/videos',
    sValidator('query', z.object({ phrase: z.string().nullable().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/artists/images',
    sValidator(
      'query',
      z.object({
        artist_name: z
          .string()
          .nullable()
          .meta({ description: 'Name of artist for desired images' })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ArtistsImageSearchFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
              }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default page is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({
            description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/artists/videos',
    sValidator(
      'query',
      z.object({
        artist_name: z
          .string()
          .nullable()
          .meta({ description: 'Name of artist for desired images' })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ArtistsVideoSearchFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
              }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default page is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({
            description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/asset-changes/change-sets',
    sValidator(
      'query',
      z.object({
        channel_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
          })
          .exactOptional(),
        batch_size: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/asset-changes/change-sets/:change-set-id',
    sValidator(
      'param',
      z.object({
        'change-set-id': z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/asset-changes/channels', (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/asset-licensing/:assetId',
    sValidator(
      'param',
      z.object({
        assetId: z
          .string()
          .nullable()
          .meta({ description: 'Getty Images assetId - examples 520621493, 112301284' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', AcquireAssetLicensesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/asset-management/assets/send-events',
    sValidator(
      'query',
      z.object({
        last_offset: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
          })
          .exactOptional(),
        event_count: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Specifies the number of events to return. Default is 50, maximum value is 100.',
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/boards',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        board_relationship: BoardRelationshipSchema.exactOptional(),
        sort_order: BoardSortOrderSchema.exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({
            description: 'Request number of boards to return in each page. (default is 30).',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/boards',
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BoardInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/boards/:board_id',
    sValidator(
      'param',
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Retrieve details for a specific board.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/boards/:board_id',
    sValidator(
      'param',
      z.object({
        board_id: z.string().nullable().meta({ description: 'Specify the board to update.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', BoardInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id',
    sValidator(
      'param',
      z.object({
        board_id: z.string().nullable().meta({ description: 'Specify the board to delete.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/boards/:board_id/assets',
    sValidator(
      'param',
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to add assets to.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .array(BoardAssetSchema)
        .nullable()
        .meta({ description: 'List assets to add to the board.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id/assets',
    sValidator(
      'param',
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to remove assets from.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        asset_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'List the assets to be removed from the board.' }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/boards/:board_id/assets/:asset_id',
    sValidator(
      'param',
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to add an asset to.' }),
        asset_id: z
          .string()
          .nullable()
          .meta({
            description:
              "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
          }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id/assets/:asset_id',
    sValidator(
      'param',
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to remove an asset from.' }),
        asset_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the asset to remove from the board.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/boards/:board_id/comments',
    sValidator(
      'param',
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to retrieve comments from.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/boards/:board_id/comments',
    sValidator(
      'param',
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board to add a comment to.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', CommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id/comments/:comment_id',
    sValidator(
      'param',
      z.object({
        board_id: z
          .string()
          .nullable()
          .meta({ description: 'Specify the board containing the comment to delete.' }),
        comment_id: z.string().nullable().meta({ description: 'Specify the comment to delete.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/collections',
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/countries',
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/customers/current',
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/downloads',
    sValidator(
      'query',
      z.object({
        date_from: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
          })
          .exactOptional(),
        date_to: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
          })
          .exactOptional(),
        use_time: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
          })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
        product_type: ProductTypeForDownloadsSchema.exactOptional(),
        company_downloads: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/downloads/images/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        auto_download: z
          .stringbool()
          .default(true)
          .meta({
            description:
              '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
          })
          .exactOptional(),
        file_type: DownloadFileTypeSchema.exactOptional(),
        height: z
          .string()
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
          })
          .exactOptional(),
        product_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
              }),
          )
          .exactOptional(),
        product_type: ProductTypeForDownloadsSchema.exactOptional(),
        use_team_credits: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(false)
              .meta({
                description:
                  'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PremiumAccessDownloadDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/downloads/videos/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        auto_download: z
          .stringbool()
          .default(false)
          .meta({
            description:
              '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
          })
          .exactOptional(),
        size: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the size to be downloaded.' })
          .exactOptional(),
        product_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
              }),
          )
          .exactOptional(),
        product_type: ProductTypeForDownloadsSchema.exactOptional(),
        use_team_credits: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    sValidator('json', PremiumAccessDownloadDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/events',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({ description: 'A comma separated list of event ids.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EventDetailFieldValuesSchema),
              )
              .nullable()
              .meta({ description: 'A comma separated list of fields to return in the response.' }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/events/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'An event id.' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EventDetailFieldValuesSchema),
              )
              .nullable()
              .meta({ description: 'A comma separated list of fields to return in the response.' }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
              }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageDetailFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .nullable()
          .meta({
            description: 'An image id. For more than one image please use the /v3/images endpoint.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageDetailFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id/downloadhistory',
    sValidator(
      'param',
      z.object({ id: z.string().nullable().meta({ description: 'An image id.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        company_downloads: z
          .stringbool()
          .meta({
            description:
              'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id/same-series',
    sValidator(
      'param',
      z.object({ id: z.string().nullable().meta({ description: 'Identifies an existing image' }) }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImagesFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id/similar',
    sValidator(
      'param',
      z.object({ id: z.string().nullable().meta({ description: 'Identifies an existing image' }) }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImagesFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/orders/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'An order id.' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/products',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ProductFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  'Comma separated list of fields. Allows product download requirements to be returned.',
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/purchased-assets',
    sValidator(
      'query',
      z.object({
        date_to: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
          })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(75)
          .meta({ description: 'Specifies page size. Default is 75, maximum page_size is 100.' })
          .exactOptional(),
        date_from: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
          })
          .exactOptional(),
        company_purchases: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/search/by-image/uploads/:file-name',
    sValidator('param', z.object({ 'file-name': z.string().nullable().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/events',
    sValidator(
      'query',
      z.object({
        editorial_segment: EditorialSegmentContractSchema.exactOptional(),
        date_from: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
          })
          .exactOptional(),
        date_to: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EventFieldValuesSchema),
              )
              .nullable()
              .meta({
                description: "Specifies fields to return. Default set is 'id','name','start_date'.",
              }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({
            description: 'Request results starting at a page number (default is 1, maximum is 50).',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({
            description:
              'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'Filters to events related to this phrase' })
          .exactOptional(),
        sort_order: EventSearchSortOrderSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
        'gi-country-code': z
          .string()
          .meta({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images',
    sValidator(
      'query',
      z.object({
        age_of_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AgeOfPeopleFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on the age of individuals in an image.' }),
          )
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for images by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        collection_codes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
              }),
          )
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        color: z
          .string()
          .nullable()
          .meta({
            description:
              'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
          })
          .exactOptional(),
        compositions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CompositionsFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on image composition.' }),
          )
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        embed_content_only: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Restrict search results to embeddable images. The default is false.',
          })
          .exactOptional(),
        event_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({ description: 'Filter based on specific events' }),
          )
          .exactOptional(),
        ethnicity: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EthnicityFilterTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Filter search results based on the ethnicity of individuals in an image.',
              }),
          )
          .exactOptional(),
        exclude_nudity: z
          .stringbool()
          .default(false)
          .meta({ description: 'Excludes images containing nudity. The default is false.' })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImagesFieldValuesSchema),
              )
              .nullable()
              .meta({ description: "Specifies fields to return. Defaults to 'summary_set'." }),
          )
          .exactOptional(),
        file_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SearchFileTypeSchema),
              )
              .nullable()
              .meta({ description: 'Return only images having a specific file type.' }),
          )
          .exactOptional(),
        graphical_styles: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(GraphicalStyleSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on graphical style of the image.' }),
          )
          .exactOptional(),
        graphical_styles_filter_type: GraphicalStylesFilterTypeSchema.exactOptional(),
        include_related_searches: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
              }),
          )
          .exactOptional(),
        minimum_size: TeeShirtSizeSchema.exactOptional(),
        number_of_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(NumberOfPeopleFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on the number of people in the image.' }),
          )
          .exactOptional(),
        orientations: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageOrientationRequestSchema),
              )
              .nullable()
              .meta({ description: 'Return only images with selected aspect ratios.' }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .meta({ description: 'Search images using a search phrase.' })
          .exactOptional(),
        sort_order: BlendedImageSortOrderSchema.exactOptional(),
        specific_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Return only images associated with specific people (using a comma-delimited list).',
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
        'gi-country-code': z
          .string()
          .meta({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images/creative',
    sValidator(
      'query',
      z.object({
        age_of_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AgeOfPeopleFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on the age of individuals in an image.' }),
          )
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for images by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        collection_codes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
              }),
          )
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        color: z
          .string()
          .nullable()
          .meta({
            description:
              'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
          })
          .exactOptional(),
        compositions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CompositionsFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on image composition.' }),
          )
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        embed_content_only: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Restrict search results to embeddable images. The default is false.',
          })
          .exactOptional(),
        ethnicity: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EthnicityFilterTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Filter search results based on the ethnicity of individuals in an image.',
              }),
          )
          .exactOptional(),
        exclude_keyword_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
              }),
          )
          .exactOptional(),
        exclude_nudity: z
          .stringbool()
          .default(false)
          .meta({ description: 'Excludes images containing nudity. The default is false.' })
          .exactOptional(),
        exclude_editorial_use_only: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
              }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CreativeImagesFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              }),
          )
          .exactOptional(),
        file_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SearchFileTypeSchema),
              )
              .nullable()
              .meta({ description: 'Return only images having a specific file type.' }),
          )
          .exactOptional(),
        graphical_styles: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(GraphicalStyleSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on graphical style of the image.' }),
          )
          .exactOptional(),
        graphical_styles_filter_type: GraphicalStylesFilterTypeSchema.exactOptional(),
        include_related_searches: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
              }),
          )
          .exactOptional(),
        minimum_size: TeeShirtSizeSchema.exactOptional(),
        number_of_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(NumberOfPeopleFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on the number of people in the image.' }),
          )
          .exactOptional(),
        orientations: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageOrientationRequestSchema),
              )
              .nullable()
              .meta({ description: 'Return only images with selected aspect ratios.' }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'Search images using a search phrase.' })
          .exactOptional(),
        safe_search: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          })
          .exactOptional(),
        sort_order: CreativeImageSortOrderSchema.exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CreateImageSearchFacetsFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
              }),
          )
          .exactOptional(),
        include_facets: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
          )
          .exactOptional(),
        facet_max_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
        'gi-country-code': z
          .string()
          .meta({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images/creative/by-image',
    sValidator(
      'query',
      z.object({
        asset_id: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the Getty image id to use in the search.' })
          .exactOptional(),
        exclude_editorial_use_only: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
              }),
          )
          .exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CreateImageSearchFacetsFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
              }),
          )
          .exactOptional(),
        facet_max_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CreativeImagesFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              }),
          )
          .exactOptional(),
        image_url: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the location of the image to use in the search.' })
          .exactOptional(),
        include_facets: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        product_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
        'gi-country-code': z
          .string()
          .meta({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images/editorial',
    sValidator(
      'query',
      z.object({
        age_of_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AgeOfPeopleFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on the age of individuals in an image.' }),
          )
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for images by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        collection_codes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
              }),
          )
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        compositions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CompositionsFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on image composition.' }),
          )
          .exactOptional(),
        date_from: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
          })
          .exactOptional(),
        date_to: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
          })
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        editorial_segments: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EditorialSegmentContractSchema),
              )
              .nullable()
              .meta({ description: 'Return only events with a matching editorial segment.' }),
          )
          .exactOptional(),
        embed_content_only: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Restrict search results to embeddable images. The default is false.',
          })
          .exactOptional(),
        ethnicity: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EthnicityFilterTypeSchema),
              )
              .nullable()
              .meta({
                description:
                  'Filter search results based on the ethnicity of individuals in an image.',
              }),
          )
          .exactOptional(),
        event_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({ description: 'Filter based on specific events' }),
          )
          .exactOptional(),
        exclude_keyword_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
              }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EditorialImagesFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
              }),
          )
          .exactOptional(),
        file_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SearchFileTypeSchema),
              )
              .nullable()
              .meta({ description: 'Return only images having a specific file type.' }),
          )
          .exactOptional(),
        graphical_styles: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EditorialGraphicalStyleSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on graphical style of the image.' }),
          )
          .exactOptional(),
        graphical_styles_filter_type: GraphicalStylesFilterTypeSchema.exactOptional(),
        include_related_searches: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
              }),
          )
          .exactOptional(),
        minimum_size: TeeShirtSizeSchema.exactOptional(),
        number_of_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(NumberOfPeopleFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on the number of people in the image.' }),
          )
          .exactOptional(),
        orientations: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageOrientationRequestSchema),
              )
              .nullable()
              .meta({ description: 'Return only images with selected aspect ratios.' }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .meta({ description: 'Search images using a search phrase.' })
          .exactOptional(),
        sort_order: SortOrderSchema.exactOptional(),
        specific_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Return only images associated with specific people (using a comma-delimited list).',
              }),
          )
          .exactOptional(),
        minimum_quality_rank: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
              }),
          )
          .exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EditorialImageSearchFacetsFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
              }),
          )
          .exactOptional(),
        include_facets: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
          )
          .exactOptional(),
        facet_max_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
        'gi-country-code': z
          .string()
          .meta({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/videos/creative',
    sValidator(
      'query',
      z.object({
        age_of_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AgeOfPeopleFilterTypeSchema),
              )
              .nullable()
              .meta({
                description: 'Provides filtering according to the age of individuals in a video.',
              }),
          )
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for videos by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        aspect_ratios: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoAspectRatioFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Search for videos by specific aspect ratios.' }),
          )
          .exactOptional(),
        collection_codes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Provides filtering by collection code.' }),
          )
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        compositions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CompositionsFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on video composition.' }),
          )
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        exclude_nudity: z
          .stringbool()
          .default(false)
          .meta({ description: 'Excludes videos containing nudity. The default is false.' })
          .exactOptional(),
        exclude_editorial_use_only: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
              }),
          )
          .exactOptional(),
        exclude_keyword_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
              }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CreativeVideosFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              }),
          )
          .exactOptional(),
        format_available: VideoFormatsRequestSchema.exactOptional(),
        frame_rates: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoFrameRatesSchema),
              )
              .nullable()
              .meta({ description: 'Provides filtering by video frame rate (frames/second).' }),
          )
          .exactOptional(),
        image_techniques: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTechniquesFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on image technique.' }),
          )
          .exactOptional(),
        include_related_searches: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
              }),
          )
          .exactOptional(),
        license_models: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LicenseModelVideoRequestSchema),
              )
              .nullable()
              .meta({ description: 'Specifies the video licensing model(s).' }),
          )
          .exactOptional(),
        orientations: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoOrientationRequestSchema),
              )
              .nullable()
              .meta({ description: 'Return only videos with selected orientations.' }),
          )
          .exactOptional(),
        min_clip_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({ description: 'Provides filtering by minimum length of video clip, in seconds' })
          .exactOptional(),
        max_clip_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({ description: 'Provides filtering by maximum length of video, in seconds' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'Free-text search query.' })
          .exactOptional(),
        safe_search: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          })
          .exactOptional(),
        sort_order: CreativeVideoSortOrderSchema.exactOptional(),
        release_status: ReleaseStatusSchema.exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CreateVideoSearchFacetsFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
              }),
          )
          .exactOptional(),
        facet_max_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
        include_facets: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
          )
          .exactOptional(),
        viewpoints: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ViewpointsFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on viewpoint.' }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
        'gi-country-code': z
          .string()
          .meta({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/videos/creative/by-image',
    sValidator(
      'query',
      z.object({
        asset_id: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the Getty video id to use in the search.' })
          .exactOptional(),
        exclude_editorial_use_only: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
              }),
          )
          .exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CreateVideoSearchFacetsFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
              }),
          )
          .exactOptional(),
        facet_max_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CreativeVideosFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              }),
          )
          .exactOptional(),
        image_url: z
          .string()
          .nullable()
          .meta({ description: 'Specifies the location of the image to use in the search.' })
          .exactOptional(),
        include_facets: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Request results starting at a page number (default is 1).' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({
            description:
              'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          })
          .exactOptional(),
        product_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
        'gi-country-code': z
          .string()
          .meta({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/videos/editorial',
    sValidator(
      'query',
      z.object({
        age_of_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AgeOfPeopleFilterTypeSchema),
              )
              .nullable()
              .meta({
                description: 'Provides filtering according to the age of individuals in a video.',
              }),
          )
          .exactOptional(),
        artists: z
          .string()
          .nullable()
          .meta({
            description:
              'Search for videos by specific artists (free-text, comma-separated list of artists).',
          })
          .exactOptional(),
        aspect_ratios: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoAspectRatioFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Search for videos by specific aspect ratios.' }),
          )
          .exactOptional(),
        collection_codes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Provides filtering by collection code.' }),
          )
          .exactOptional(),
        collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
        compositions: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CompositionsFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on video composition.' }),
          )
          .exactOptional(),
        download_product: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          })
          .exactOptional(),
        editorial_video_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EditorialVideoTypeSchema),
              )
              .nullable()
              .meta({ description: 'Allows filtering by types of video.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EditorialVideosFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              }),
          )
          .exactOptional(),
        format_available: VideoFormatsRequestSchema.exactOptional(),
        frame_rates: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoFrameRatesSchema),
              )
              .nullable()
              .meta({ description: 'Provides filtering by video frame rate (frames/second).' }),
          )
          .exactOptional(),
        image_techniques: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTechniquesFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on image technique.' }),
          )
          .exactOptional(),
        include_related_searches: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Specifies whether or not to include related searches in the response. The default is false.',
          })
          .exactOptional(),
        keyword_ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  ),
                ),
              )
              .nullable()
              .meta({
                description:
                  'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
              }),
          )
          .exactOptional(),
        min_clip_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({ description: 'Provides filtering by minimum length of video clip, in seconds' })
          .exactOptional(),
        max_clip_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({ description: 'Provides filtering by maximum length of video clip, in seconds' })
          .exactOptional(),
        orientations: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoOrientationRequestSchema),
              )
              .nullable()
              .meta({ description: 'Return only videos with selected orientations.' }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
        phrase: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'Free-text search query.' })
          .exactOptional(),
        sort_order: SortOrderSchema.exactOptional(),
        specific_people: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: "Allows filtering by specific peoples' names." }),
          )
          .exactOptional(),
        release_status: ReleaseStatusSchema.exactOptional(),
        facet_fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(EditorialVideoSearchFacetsFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
              }),
          )
          .exactOptional(),
        include_facets: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Specifies whether or not to include facets in the result set. Default is "false".',
              }),
          )
          .exactOptional(),
        facet_max_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(300)
          .meta({
            description:
              'Specifies the maximum number of facets to return per type. Default is 300.',
          })
          .exactOptional(),
        viewpoints: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ViewpointsFilterTypeSchema),
              )
              .nullable()
              .meta({ description: 'Filter based on viewpoint.' }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
        'gi-country-code': z
          .string()
          .meta({
            description:
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/usage-batches/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .nullable()
          .meta({ description: 'Specifies a unique batch transaction id to identify the report.' }),
      }),
    ),
    sValidator('json', ReportUsageBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
              }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoDetailFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .nullable()
          .meta({
            description: 'A video id. For more than one video please use the /v3/video endpoint.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(VideoDetailFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id/downloadhistory',
    sValidator(
      'param',
      z.object({ id: z.string().nullable().meta({ description: 'A video id.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        company_downloads: z
          .stringbool()
          .meta({
            description:
              'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id/same-series',
    sValidator(
      'param',
      z.object({ id: z.string().nullable().meta({ description: 'Identifies an existing video' }) }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AssociatedVideoDetailFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id/similar',
    sValidator(
      'param',
      z.object({ id: z.string().nullable().meta({ description: 'A video id.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(AssociatedVideoDetailFieldValuesSchema),
              )
              .nullable()
              .meta({
                description:
                  "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
              }),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ description: 'Identifies page to return. Default is 1.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(30)
          .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'accept-language': z
          .string()
          .meta({
            description:
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
