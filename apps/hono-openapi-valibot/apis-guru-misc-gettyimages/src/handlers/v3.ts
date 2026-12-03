import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AcquireAssetLicensesRequestSchema,
  AddBoardAssetsResultSchema,
  AffiliateImageSearchResponseSchema,
  AffiliateSearchStyleSchema,
  AffiliateVideoSearchResponseSchema,
  AgeOfPeopleFilterTypeSchema,
  ArtistsImageSearchFieldValuesSchema,
  ArtistsVideoSearchFieldValuesSchema,
  AssetChangesSchema,
  AssetDownloadHistoryResultsSchema,
  AssetLicensingResponseSchema,
  AssociatedVideoDetailFieldValuesSchema,
  BlendedImageSortOrderSchema,
  BoardAssetSchema,
  BoardCreatedSchema,
  BoardDetailSchema,
  BoardInfoSchema,
  BoardListSchema,
  BoardRelationshipSchema,
  BoardSortOrderSchema,
  ChannelSchema,
  CollectionsFilterTypeSchema,
  CollectionsListSchema,
  CommentCreatedSchema,
  CommentRequestSchema,
  CommentsListSchema,
  CompositionsFilterTypeSchema,
  CountriesListSchema,
  CreateImageSearchFacetsFieldsSchema,
  CreateVideoSearchFacetsFieldsSchema,
  CreativeImageSearchResultsSchema,
  CreativeImageSortOrderSchema,
  CreativeImagesFieldValuesSchema,
  CreativeVideoSearchResultsSchema,
  CreativeVideoSortOrderSchema,
  CreativeVideosFieldValuesSchema,
  CustomerInfoResponseSchema,
  DownloadFileTypeSchema,
  EditorialGraphicalStyleSchema,
  EditorialImageSearchFacetsFieldsSchema,
  EditorialImageSearchResultsSchema,
  EditorialImagesFieldValuesSchema,
  EditorialSegmentContractSchema,
  EditorialVideoSearchFacetsFieldsSchema,
  EditorialVideoSearchResultsSchema,
  EditorialVideoTypeSchema,
  EditorialVideosFieldValuesSchema,
  EthnicityFilterTypeSchema,
  EventDetailFieldValuesSchema,
  EventFieldValuesSchema,
  EventSearchSortOrderSchema,
  EventsSearchResultSchema,
  GetDownloadsResponseSchema,
  GetSendEventsResponseSchema,
  GraphicalStyleSchema,
  GraphicalStylesFilterTypeSchema,
  ImageDetailFieldValuesSchema,
  ImageOrientationRequestSchema,
  ImageSearchItemSearchResultsSchema,
  ImageTechniquesFilterTypeSchema,
  ImagesDetailResultsSchema,
  ImagesFieldValuesSchema,
  LicenseModelVideoRequestSchema,
  NumberOfPeopleFilterTypeSchema,
  OrderDetailSchema,
  PremiumAccessDownloadDataSchema,
  PreviousAssetPurchasesSchema,
  ProductFieldValuesSchema,
  ProductTypeForDownloadsSchema,
  ProductsResultSchema,
  ReleaseStatusSchema,
  SearchByImageResourceResultsSchema,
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
  ReportUsageBatchResponseSchema,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/affiliates/search/images',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AffiliateImageSearchResponseSchema) } },
          description: 'Success',
        },
      },
      summary: '',
      tags: ['AffiliateSearch'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          phrase: v.pipe(
            v.nullable(v.string()),
            v.description('Search images using a search phrase.'),
          ),
          style: AffiliateSearchStyleSchema,
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/affiliates/search/videos',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AffiliateVideoSearchResponseSchema) } },
          description: 'Success',
        },
      },
      tags: ['AffiliateSearch'],
    }),
    validator('query', v.partial(v.object({ phrase: v.nullable(v.string()) }))),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/artists/images',
    describeRoute({
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Search for images by a photographer',
      tags: ['Artists'],
    }),
    validator(
      'query',
      v.object({
        artist_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Name of artist for desired images')),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ArtistsImageSearchFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default page is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.description('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/artists/videos',
    describeRoute({
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Search for videos by a photographer',
      tags: ['Artists'],
    }),
    validator(
      'query',
      v.object({
        artist_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Name of artist for desired images')),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ArtistsVideoSearchFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default page is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.description('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/asset-changes/change-sets',
    describeRoute({
      description:
        "# Asset Changes\n\nGet notifications about new, updated or deleted assets for a specific channel.\n\n##  Quickstart\n\nYou'll need an API key and an access token to use this resource. \n\nMaximum batch size is 2200.\n\nChange-sets must be confirmed before a new batch of notifications can be retrieved from this endpoint. Use the DELETE asset-changes/change-sets/{change-set-id} endpoint to confirm reciept of these notifications.\n\nValues returned for asset_type include Image, Film, and null. Values returned for asset_lifecycle include New, Update, and Delete.\n\nDelete notifications may be provided for asset ids that have not previously been received as New or Update notifications. Delete notifications may return null for the asset_type.\n\nIf there are no notifications in the channel an empty response body will be returned.\n\nNotifications older than 60 days will be removed from partner channels.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetChangesSchema) } },
          description: 'Success - Channel contains unconfirmed asset change notifications',
        },
        '201': {
          content: { 'application/json': { schema: resolver(AssetChangesSchema) } },
          description: 'Created',
        },
        '400': { description: 'InvalidChannelIdException' },
        '403': { description: 'Your access token does not authorize access to this resource' },
        '404': { description: 'The channel you specified does not exist' },
      },
      summary: 'Get asset change notifications.',
      tags: ['AssetChanges'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          channel_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
            ),
          ),
          batch_size: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/asset-changes/change-sets/:change-set-id',
    describeRoute({
      description:
        "# Delete Asset Changes\n\nConfirm asset changes acknowledges receipt of asset changes (from the PUT asset-changes endpoint).\n\n##  Quickstart\n\nYou'll need an API key and an access token to use this resource.\n\nUse the change_set_id from the PUT asset-changes/change-sets endpoint to confirm receipt of notifications.\n",
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'InvalidChangeSetId' },
        '403': { description: 'Your access token does not authorize access to this resource' },
        '404': { description: 'Transaction was not found' },
      },
      summary: 'Confirm asset change notifications.',
      tags: ['AssetChanges'],
    }),
    validator(
      'param',
      v.object({
        'change-set-id': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/asset-changes/channels',
    describeRoute({
      description:
        "# Get Partner Channels\n\nRetrieves the channel data for the partner. This data can be used to populate the channel_id parameter in the Put Asset Changes query.\n\n##  Quickstart\n\nYou'll need an API key and an access token to use this resource.\n\nPartners who have a channel that has been removed should contact their sales representative to be set up again.\n\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ChannelSchema)) } },
          description: 'Success',
        },
        '403': { description: 'UnauthorizedToAccessResource' },
        '404': { description: 'ChannelsNotFound' },
      },
      summary: 'Get a list of asset change notification channels.',
      tags: ['AssetChanges'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/asset-licensing/:assetId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetLicensingResponseSchema) } },
          description: 'Success',
        },
        '400': { description: 'InvalidRequestParameters' },
        '401': { description: 'AuthorizationTokenRequired' },
        '402': { description: 'NotEnoughCreditsForPurchase' },
        '404': { description: 'StandardLicenseNotFound' },
      },
      summary: 'Endpoint for acquiring extended licenses with iStock credits for an asset.',
      tags: ['AssetLicensing'],
    }),
    validator(
      'param',
      v.object({
        assetId: v.pipe(
          v.nullable(v.string()),
          v.description('Getty Images assetId - examples 520621493, 112301284'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    validator('json', AcquireAssetLicensesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/asset-management/assets/send-events',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetSendEventsResponseSchema) },
            'text/json': { schema: resolver(GetSendEventsResponseSchema) },
            'text/plain': { schema: resolver(GetSendEventsResponseSchema) },
          },
          description: 'Success',
        },
        '400': { description: 'EventCountOutOfRange' },
      },
      tags: ['AssetManagement'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          last_offset: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
            ),
          ),
          event_count: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              'Specifies the number of events to return. Default is 50, maximum value is 100.',
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/boards',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BoardListSchema) } },
          description: 'Success',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get all boards that the user participates in',
      tags: ['Boards'],
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Request results starting at a page number (default is 1).'),
          v.metadata({ default: 1 }),
        ),
        board_relationship: v.optional(BoardRelationshipSchema),
        sort_order: v.optional(BoardSortOrderSchema),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description('Request number of boards to return in each page. (default is 30).'),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/boards',
    describeRoute({
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BoardCreatedSchema) } },
          description: 'Created',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Create a new board',
      tags: ['Boards'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    validator('json', BoardInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/boards/:board_id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BoardDetailSchema) } },
          description: 'Success',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Get assets and metadata for a specific board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Retrieve details for a specific board.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/boards/:board_id',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '204': { description: 'Updated' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'InsufficientAccess' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Update a board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(v.nullable(v.string()), v.description('Specify the board to update.')),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    validator('json', BoardInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '204': { description: '' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'InsufficientAccess' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Delete a board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(v.nullable(v.string()), v.description('Specify the board to delete.')),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/boards/:board_id/assets',
    describeRoute({
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AddBoardAssetsResultSchema) } },
          description: 'Created',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'InsufficientAccess' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Add assets to a board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to add assets to.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.pipe(
        v.nullable(v.array(BoardAssetSchema)),
        v.description('List assets to add to the board.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id/assets',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'InsufficientAccess' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Remove assets from a board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to remove assets from.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          asset_ids: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description('List the assets to be removed from the board.'),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/boards/:board_id/assets/:asset_id',
    describeRoute({
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'AssetNotFound' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Add an asset to a board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to add an asset to.'),
        ),
        asset_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id/assets/:asset_id',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'InsufficientAccess' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Remove an asset from a board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to remove an asset from.'),
        ),
        asset_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the asset to remove from the board.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/boards/:board_id/comments',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentsListSchema) } },
          description: 'Success',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Get comments from a board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to retrieve comments from.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/boards/:board_id/comments',
    describeRoute({
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CommentCreatedSchema) } },
          description: 'Created',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'InsufficientAccess' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Add a comment to a board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board to add a comment to.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    validator('json', CommentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/boards/:board_id/comments/:comment_id',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '204': { description: 'CommentDeleted' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'InsufficientAccess' },
        '404': { description: 'BoardNotFound' },
      },
      summary: 'Delete a comment from a board',
      tags: ['Boards'],
    }),
    validator(
      'param',
      v.object({
        board_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specify the board containing the comment to delete.'),
        ),
        comment_id: v.pipe(v.nullable(v.string()), v.description('Specify the comment to delete.')),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/collections',
    describeRoute({
      description:
        "Use this endpoint to retrieve collections associated with your Getty Images account. To browse available collections see our [Image collections page]( http://www.gettyimages.com/creative-images/collections).\n\nYou'll need an API key and access token to use this resource.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollectionsListSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Gets collections applicable for the customer.',
      tags: ['Collections'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/countries',
    describeRoute({
      description:
        "Returns a list of country objects that contains country name, two letter ISO abbreviation and three letter ISO abbreviation.\n\nYou'll need an API key and access token to use this resource.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CountriesListSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Gets countries codes and names.',
      tags: ['Countries'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/customers/current',
    describeRoute({
      description:
        "Returns the first, middle and last name of the authenticated user.\n\nYou'll need an API key and access token to use this resource.\n\t\nPlease consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerInfoResponseSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidRequestParameters' },
        '401': { description: 'Unauthorized' },
        '503': { description: 'ServiceUnavailable' },
      },
      summary: 'Returns information about the current user.',
      tags: ['Customers'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/downloads',
    describeRoute({
      description:
        "Returns information about a customer's previously downloaded assets.\n\nYou'll need an API key and access token to use this resource.\n \n\t\nThis endpoint requires being a Getty Images customer to limit your results to only assets that you have a license to use, \nyou need to also include an authorization token in the header of your request. \nPlease consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetDownloadsResponseSchema) } },
          description: 'OK',
        },
        '400': { description: 'Bad request' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'Forbidden' },
      },
      summary: "Returns information about a customer's downloaded assets.",
      tags: ['Downloads'],
    }),
    validator(
      'query',
      v.object({
        date_from: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
            ),
          ),
        ),
        date_to: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
            ),
          ),
        ),
        use_time: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
          v.metadata({ default: 30 }),
        ),
        product_type: v.optional(ProductTypeForDownloadsSchema),
        company_downloads: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/downloads/images/:id',
    describeRoute({
      description:
        'Use this endpoint to generate download URLs and related data for images you are authorized to download.\n\nMost product offerings have enforced periodic download limits such as monthly, weekly, and daily. When this operation executes, the count of allowed downloads is decremented by one for the product offering. Once the download limit is reached for a given product offering, no further downloads may be requested for that product offering until the next download period.\n\nThe download limit for a given download period is covered in your product agreement established with Getty Images.\n\nYou\'ll need an API key and a [Resource Owner Grant or Implicit Grant](http://developers.gettyimages.com/en/authorization-faq.html) access token to use this resource.\n\n## Auto Downloads\nThe `auto_download` request query parameter specifies whether to automatically download the image.\n\nIf the `auto_download` request query parameter is set to _true_, the API will return an HTTP status code 303 *See Other*. Your client code will need to process this response and redirect to the URI specified in the *Location* header to enable you to automatically download the file. The redirection workflow follows the [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4.4).\n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/images/[asset_id]?auto_download=true\n```\n\nServer Response:\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response Location header. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\n```\nHTTP/1.1 303 See Other\nLocation: https://delivery.gettyimages.com/...\n```\n\nIf the `auto_download` request query parameter is set to false, the API will return a HTTP status code 200, along with the URI in the response body which can be used to download the image. \n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/images/[asset_id]?auto_download=false\n```\n\nServer Response:\n\n```\nHTTP/1.1 200 OK\n{\n\t"uri": "https://delivery.gettyimages.com/..."\n}\n```\n## Downloading Via the Returned URI\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\nThe URI returned by this call should be considered opaque and the format could change at any time.\nIn order to get the filename, length or file type, the response headers must be inspected. An example\nresponse follows:\n\n```\ncontent-length: 33959979\ncontent-type: image/jpeg\ncontent-disposition: attachment; filename=GettyImages-1167612765.jpg\n```\n\nThe `content-disposition` header must be parsed to get a usable filename.\n\n## Download URI expiration\n\nDownload URIs are _**only valid for 24 hours**_, starting from the moment they are returned from this call.\n',
      responses: {
        '200': { description: 'OK' },
        '303': { description: 'See Other' },
        '400': { description: 'MissingRequiredQueryParameters' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'OverageLimitReached' },
        '404': { description: 'ImageNotFound' },
      },
      summary: 'Download an image',
      tags: ['Downloads'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description(
            '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        auto_download: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
          ),
        ),
        file_type: v.optional(DownloadFileTypeSchema),
        height: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
            ),
          ),
        ),
        product_id: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
            ),
          ),
        ),
        product_type: v.optional(ProductTypeForDownloadsSchema),
        use_team_credits: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            'false',
          ),
          v.description(
            'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    validator('json', PremiumAccessDownloadDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/downloads/videos/:id',
    describeRoute({
      description:
        'Use this endpoint to generate download URLs and related data for videos you are authorized to download.\n\nMost product offerings have enforced periodic download limits such as monthly, weekly, and daily. When this operation executes, the count of allowed downloads is decremented by one for the product offering. Once the download limit is reached for a given product offering, no further downloads may be requested for that product offering until the next download period.\n\nThe download limit for a given download period is covered in your product agreement established with Getty Images.\n\nYou\'ll need an API key and a [Resource Owner Grant or Implicit Grant](http://developers.gettyimages.com/en/authorization-faq.html) access token to use this resource.\n\n## Auto Downloads\nThe `auto_download` request query parameter specifies whether to automatically download the video.\n\nIf the `auto_download` request query parameter is set to _true_, the API will return an HTTP status code 303 *See Other*. Your client code will need to process this response and redirect to the URI specified in the *Location* header to enable you to automatically download the file. The redirection workflow follows the [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4.4).\n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/videos/[asset_id]?auto_download=true\n```\n\nServer Response:\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response Location header. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\n```\nHTTP/1.1 303 See Other\nLocation: https://delivery.gettyimages.com/...\n```\n\nIf the `auto_download` request query parameter is set to false, the API will return a HTTP status code 200, along with the URI in the response body which can be used to download the video. \n\nClient Request:\n\n```\nhttps://api.gettyimages.com/v3/downloads/videos/[asset_id]?auto_download=false\n```\n\nServer Response:\n\n```\nHTTP/1.1 200 OK\n{\n\t"uri": "https://delivery.gettyimages.com/..."\n}\n```\n\n## Downloading Via the Returned URI\n\nYour client code should follow redirect (3xx) status codes returned from the URI in the response. More information here: [HTTP 1.1 protocol](https://tools.ietf.org/html/rfc7231#section-6.4).\n\nThe URI returned by this call should be considered opaque and the format could change at any time.\nIn order to get the filename, length or file type, the response headers must be inspected. An example\nresponse follows:\n\n```\ncontent-length: 283925783\ncontent-type: video/quicktime\ncontent-disposition: attachment; filename=GettyImages-690773579.mov\n```\n\nThe `content-disposition` header must be parsed to get a usable filename.\n\n## Download URI expiration\n\nDownload URIs are _**only valid for 24 hours**_, starting from the moment they are returned from this call.\n',
      responses: {
        '200': { description: 'OK' },
        '303': { description: 'See Other' },
        '400': { description: 'MissingRequiredQueryParameters' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'OverageLimitReached' },
        '404': { description: 'VideoNotFound' },
      },
      summary: 'Download a video',
      tags: ['Downloads'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description(
            '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        auto_download: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
          ),
        ),
        size: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Specifies the size to be downloaded.')),
        ),
        product_id: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
            ),
          ),
        ),
        product_type: v.optional(ProductTypeForDownloadsSchema),
        use_team_credits: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    validator('json', PremiumAccessDownloadDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/events',
    describeRoute({
      description:
        'This endpoint returns the detailed event metadata for all specified events. Getty Images news, sports and entertainment photographers and\nvideographers cover editorially relevant events occurring around the world.  All images or video clips produced in association with \nan event, are assigned the same EventID. EventIDs are part of the meta-data returned in SearchForImages Results. Only content \nproduced under a Getty Images brand name (Getty Images News, Getty Images Sports, Getty Images Entertainment, Film Magic, Wire Image) \nwill be consistently assigned an EventID. The Event framework may also be used to group similar content, such as \n"Hats from the Royal Wedding" or "Odd-ballOffbeat images of the week". \n\nYou\'ll need an API key and access token to use this resource.\n',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'InvalidRequestParameters' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'EventNotFound' },
      },
      summary: 'Get metadata for multiple events',
      tags: ['Events'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ids: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description('A comma separated list of event ids.'),
          ),
          fields: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EventDetailFieldValuesSchema),
                ),
              ),
            ),
            v.description('A comma separated list of fields to return in the response.'),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/events/:id',
    describeRoute({
      description:
        'This endpoint returns the detailed event metadata for a specified event. Getty Images news, sports and entertainment \nphotographers and videographers cover editorially relevant events occurring around the world.  \nAll images or video clips produced in association with an event, are assigned the same EventID. \nEventIDs are part of the meta-data returned in SearchForImages Results. Only content produced under a Getty Images \nbrand name (Getty Images News, Getty Images Sports, Getty Images Entertainment, Film Magic, Wire Image) will be \nconsistently assigned an EventID. The Event framework may also be used to group similar content, such as \n"Hats from the Royal Wedding" or "Odd-ballOffbeat images of the week". \n\nYou\'ll need an API key and access token to use this resource.\n',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'InvalidRequestParameters' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'EventNotFound' },
      },
      summary: 'Get metadata for a single event',
      tags: ['Events'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('An event id.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EventDetailFieldValuesSchema),
                ),
              ),
            ),
            v.description('A comma separated list of fields to return in the response.'),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images',
    describeRoute({
      description:
        'This endpoint returns the detailed image metadata for all specified images.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build \nsearch response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "artist",\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist", \n        "artist_title", \n        "asset_family",\n        "call_for_image",\n        "caption", \n        "city",\n        "collection_code",\n        "collection_id", \n        "collection_name",\n        "color_type", \n        "copyright", \n        "country", \n        "credit_line", \n        "date_created", \n        "date_submitted",\n        "download_sizes", \n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "state_province", \n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution\nfiles that are most frequently used to build a UI displaying search results. The following fields are provided for every image \nin your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImagesDetailResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'ImageNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Get metadata for multiple images by supplying multiple image ids',
      tags: ['Images'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ids: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
            ),
          ),
          fields: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageDetailFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id',
    describeRoute({
      description:
        'This endpoint returns the detailed image metadata for a specified image.\n\nYou\'ll need an API key and access token to use this resource. \n \n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that\nare often used to build search response results. The following fields are provided for every image in your\nresult set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "artist",\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are \noften used to build a detailed view of images. The following fields are provided for every image in your \nresult set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist", \n        "artist_title", \n        "asset_family",\n        "call_for_image",\n        "caption", \n        "city",\n        "collection_code",\n        "collection_id", \n        "collection_name",\n        "color_type", \n        "copyright", \n        "country", \n        "credit_line", \n        "date_created", \n        "date_submitted",\n        "download_sizes", \n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "state_province", \n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low\nresolution files that are most frequently used to build a UI displaying search results. The following fields are provided\nfor every image in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n\n\n\n          "name": "string",\n          "uri": "string"',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImagesDetailResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'ImageNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Get metadata for a single image by supplying one image id',
      tags: ['Images'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('An image id. For more than one image please use the /v3/images endpoint.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageDetailFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id/downloadhistory',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetDownloadHistoryResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'Bad request' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'ImageNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: "Returns information about a customer's download history for a specific asset",
      tags: ['Images'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.nullable(v.string()), v.description('An image id.')) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          company_downloads: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id/same-series',
    describeRoute({
      description:
        'This endpoint will provide the list of images, if any exist, from the same series as the specified creative asset id. These images are typically from the same photo shoot. This functionality will not work for editorial assets.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build\nsearch response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ]\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files \nthat are most frequently used to build a UI displaying search results. The following fields are provided for every image in your result\nset when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImageSearchItemSearchResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'ImageNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Retrieve creative images from the same series',
      tags: ['Images'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('Identifies an existing image')),
      }),
    ),
    validator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImagesFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/images/:id/similar',
    describeRoute({
      description:
        'This endpoint will provide a list of images that are similar to the specified asset id.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build\nsearch response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ]\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files \nthat are most frequently used to build a UI displaying search results. The following fields are provided for every image in your result\nset when you include **display_set** in your request.\n\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImageSearchItemSearchResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'ImageNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Retrieve similar images',
      tags: ['Images'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('Identifies an existing image')),
      }),
    ),
    validator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImagesFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/orders/:id',
    describeRoute({
      description:
        "This endpoint returns detailed order metadata for a specified order.\nUse of this endpoint requires configuration changes to your API key. \n\nYou'll need an API key and access token to use this resource.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrderDetailSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'NoAccessToOrderMetadata' },
        '404': { description: 'OrderNotFound' },
      },
      summary: 'Get order metadata',
      tags: ['Orders'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('An order id.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/products',
    describeRoute({
      description:
        "This endpoint returns all products available to the username used during authentication. As such, this endpoint requires the use of\na fully authorized access_token. The product data can then be used as search filters, restricting results to images from a specific product.\n\nYou'll need an API key and access token to use this resource.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductsResultSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidRequestParameters' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'CreditPack' },
      },
      summary: 'Get Products',
      tags: ['Products'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ProductFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              'Comma separated list of fields. Allows product download requirements to be returned.',
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/purchased-assets',
    describeRoute({
      description:
        "This endpoint returns a list of all assets purchased on gettyimages.com by the username used for authentication. \nUse of this endpoint requires configuration changes to your API key. Please contact your sales representative\nto learn more.\n\nYou'll need an API key and access token to use this resource.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PreviousAssetPurchasesSchema) } },
          description: 'OK',
        },
        '400': { description: 'PageNumberLessThanOne' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'InsufficientPermissions' },
      },
      summary: 'Get Previously Purchased Images and Video',
      tags: ['Purchases'],
    }),
    validator(
      'query',
      v.object({
        date_to: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '75',
          ),
          v.description('Specifies page size. Default is 75, maximum page_size is 100.'),
          v.metadata({ default: 75 }),
        ),
        date_from: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
            ),
          ),
        ),
        company_purchases: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/search/by-image/uploads/:file-name',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
      },
      summary: 'Upload image for use by the search creative images/videos operations',
      tags: ['Search'],
    }),
    validator(
      'param',
      v.object({ 'file-name': v.pipe(v.nullable(v.string()), v.description('')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/events',
    describeRoute({
      description:
        'Use this endpoint to search Getty Images news, sports and entertainment events. Getty Images photographers and videographers cover editorially relevant events occurring around the world.  All images or video clips produced in association with an event, are assigned the same EventID. EventIDs are part of the meta-data returned in Search Results. Only content produced under a Getty Images brand name (Getty Images News, Getty Images Sports, Getty Images Entertainment, Film Magic, Wire Image) will be consistently assigned an EventID. The Event framework may also be used to group similar content, such as "Hats from the Royal Wedding" or "Odd-ballOffbeat images of the week".   \n\nYou\'ll need an API key and access token to use this resource.\n\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventsSearchResultSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
      },
      summary: 'Search for events',
      tags: ['Search'],
    }),
    validator(
      'query',
      v.object({
        editorial_segment: v.optional(EditorialSegmentContractSchema),
        date_from: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
            ),
          ),
        ),
        date_to: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EventFieldValuesSchema),
                ),
              ),
            ),
            v.description("Specifies fields to return. Default set is 'id','name','start_date'."),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Request results starting at a page number (default is 1, maximum is 50).'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description(
            'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
          ),
          v.metadata({ default: 30 }),
        ),
        phrase: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('Filters to events related to this phrase'),
        ),
        sort_order: v.optional(EventSearchSortOrderSchema),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
          'gi-country-code': v.pipe(
            v.string(),
            v.description(
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images',
    describeRoute({
      description:
        '## _This endpoint draws from such a large diversity of content, the results will not be as relevant as when the more specific Creative or Editorial endpoints are used. Additionally, the response time for this endpoint is slower compared to that for Creative and Editorial-specific endpoints. For these reasons,_ _**it is highly recommended that those endpoints are used instead of this blended endpoint.**_\n\n\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.<br>\nTo include your API token in the search request, add it to the headers as a Bearer token (example in curl):\n\n\t-H "Authorization: Bearer <your-token>"\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of images. \nThe following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n]\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most \nfrequently used to build a UI displaying search results. The following fields are provided for every image in your result set when you include **display_set**\nin your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ImageSearchItemSearchResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
      },
      summary: 'Search for both creative and editorial images - *** DEPRECATED ***',
      tags: ['Search'],
    }),
    validator(
      'query',
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AgeOfPeopleFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on the age of individuals in an image.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for images by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
            ),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        color: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
            ),
          ),
        ),
        compositions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CompositionsFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on image composition.'),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        embed_content_only: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Restrict search results to embeddable images. The default is false.'),
        ),
        event_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description('Filter based on specific events'),
          ),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EthnicityFilterTypeSchema),
                ),
              ),
            ),
            v.description(
              'Filter search results based on the ethnicity of individuals in an image.',
            ),
          ),
        ),
        exclude_nudity: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Excludes images containing nudity. The default is false.'),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImagesFieldValuesSchema),
                ),
              ),
            ),
            v.description("Specifies fields to return. Defaults to 'summary_set'."),
          ),
        ),
        file_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SearchFileTypeSchema),
                ),
              ),
            ),
            v.description('Return only images having a specific file type.'),
          ),
        ),
        graphical_styles: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(GraphicalStyleSchema),
                ),
              ),
            ),
            v.description('Filter based on graphical style of the image.'),
          ),
        ),
        graphical_styles_filter_type: v.optional(GraphicalStylesFilterTypeSchema),
        include_related_searches: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description(
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        minimum_size: v.optional(TeeShirtSizeSchema),
        number_of_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(NumberOfPeopleFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on the number of people in the image.'),
          ),
        ),
        orientations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageOrientationRequestSchema),
                ),
              ),
            ),
            v.description('Return only images with selected aspect ratios.'),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Request results starting at a page number (default is 1).'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
          v.metadata({ default: 30 }),
        ),
        phrase: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Search images using a search phrase.')),
        ),
        sort_order: v.optional(BlendedImageSortOrderSchema),
        specific_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'Return only images associated with specific people (using a comma-delimited list).',
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
          'gi-country-code': v.pipe(
            v.string(),
            v.description(
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images/creative',
    describeRoute({
      description:
        'Use this endpoint to search our contemporary stock photos, illustrations and archival images.\n\nYou\'ll need an API key and access token to use this resource.\n \nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to \nbuild search response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to \nbuild a detailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n]\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution\nfiles that are most frequently used to build a UI displaying search results. The following fields are provided for every image \nin your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeImageSearchResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Search for creative images only',
      tags: ['Search'],
    }),
    validator(
      'query',
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AgeOfPeopleFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on the age of individuals in an image.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for images by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
            ),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        color: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
            ),
          ),
        ),
        compositions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CompositionsFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on image composition.'),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        embed_content_only: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Restrict search results to embeddable images. The default is false.'),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EthnicityFilterTypeSchema),
                ),
              ),
            ),
            v.description(
              'Filter search results based on the ethnicity of individuals in an image.',
            ),
          ),
        ),
        exclude_keyword_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description(
              'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        exclude_nudity: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Excludes images containing nudity. The default is false.'),
        ),
        exclude_editorial_use_only: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CreativeImagesFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        file_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SearchFileTypeSchema),
                ),
              ),
            ),
            v.description('Return only images having a specific file type.'),
          ),
        ),
        graphical_styles: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(GraphicalStyleSchema),
                ),
              ),
            ),
            v.description('Filter based on graphical style of the image.'),
          ),
        ),
        graphical_styles_filter_type: v.optional(GraphicalStylesFilterTypeSchema),
        include_related_searches: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description(
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        minimum_size: v.optional(TeeShirtSizeSchema),
        number_of_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(NumberOfPeopleFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on the number of people in the image.'),
          ),
        ),
        orientations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageOrientationRequestSchema),
                ),
              ),
            ),
            v.description('Return only images with selected aspect ratios.'),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Request results starting at a page number (default is 1).'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
          v.metadata({ default: 30 }),
        ),
        phrase: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('Search images using a search phrase.'),
        ),
        safe_search: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          ),
        ),
        sort_order: v.optional(CreativeImageSortOrderSchema),
        facet_fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CreateImageSearchFacetsFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '300',
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
          v.metadata({ default: 300 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
          'gi-country-code': v.pipe(
            v.string(),
            v.description(
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images/creative/by-image',
    describeRoute({
      description:
        "Search for **similar creative images** by passing an `image_url` to an uploaded image OR an `asset_id` of an asset in our catalog.  All responses will have the `exclude_nudity` filter automatically applied.\n\n## Searching by URL\n\nBefore calling the search by image endpoint, an image in JPEG format must be uploaded to `https://api.gettyimages.com/v3/search/by-image/uploads/{CLIENT_IMAGE.jpg}`, where the client defines the `{CLIENT_IMAGE.jpg}` portion of the URL.\n\nFor example, using cURL:\n\n``` sh\ncurl -i -X PUT https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg -H 'Content-Type: image/jpeg' -H 'Api-Key: API_KEY' --data-binary \"@testimage.jpg\"\n```\n\nOnce the image has been uploaded, use the full URL in the `image_url` parameter, e.g. `image_url=https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg`.\n\n- Uploaded files must be 10MB or smaller.\n- Uploads to the same URL will overwrite each other, so ensure that the client application is handling naming uniqueness appropriately.\n- Uploads expire after 24 hours.\n- Uploads and searches must be performed using the _same_ API Key.\n\n## Searching by asset id\n\nWhen searching by `asset_id`, any image or video asset id in the Getty/iStock catalog can be used as the source for similar images.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchByImageResourceResultsSchema) } },
          description: 'Success',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'AssetNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Search for creative images based on url',
      tags: ['Search'],
    }),
    validator(
      'query',
      v.object({
        asset_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specifies the Getty image id to use in the search.'),
          ),
        ),
        exclude_editorial_use_only: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
            ),
          ),
        ),
        facet_fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CreateImageSearchFacetsFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '300',
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
          v.metadata({ default: 300 }),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CreativeImagesFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        image_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specifies the location of the image to use in the search.'),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Request results starting at a page number (default is 1).'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
          v.metadata({ default: 30 }),
        ),
        product_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
          'gi-country-code': v.pipe(
            v.string(),
            v.description(
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/images/editorial',
    describeRoute({
      description:
        'Use this endpoint to search our editorial stock photos, illustrations and archival images.  Editorial images represent newsworthy events or illustrate matters of general interest, such as news, sport and entertainment and are generally intended for editorial use.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\nTo include your API token in the search request, add it to the headers as a Bearer token (example in curl):\n\n\t-H "Authorization: Bearer <your-token>"\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every image in your result set when you include **summary_set** in your request.\n\n```\n{\n    "images": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "display_sizes": \n        [\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "max_dimensions",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of images. The following fields are provided for every image in your result set when you include **detail_set** in your request.\n\n```\n{\n    "images": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n        "call_for_image",\n        "caption",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "copyright",\n        "date_created",\n        "display_sizes": \n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "editorial_segments",\n        "event_ids",\n        "graphical_style",\n        "license_model",\n        "max_dimensions",\n        "orientation",\n        "product_types",\n        "quality_rank",\n        "referral_destinations",\n        "title"\n    ]\n]\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every image in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "images":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EditorialImageSearchResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
      },
      summary: 'Search for editorial images only',
      tags: ['Search'],
    }),
    validator(
      'query',
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AgeOfPeopleFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on the age of individuals in an image.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for images by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
            ),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        compositions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CompositionsFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on image composition.'),
          ),
        ),
        date_from: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
            ),
          ),
        ),
        date_to: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
            ),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        editorial_segments: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EditorialSegmentContractSchema),
                ),
              ),
            ),
            v.description('Return only events with a matching editorial segment.'),
          ),
        ),
        embed_content_only: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Restrict search results to embeddable images. The default is false.'),
        ),
        ethnicity: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EthnicityFilterTypeSchema),
                ),
              ),
            ),
            v.description(
              'Filter search results based on the ethnicity of individuals in an image.',
            ),
          ),
        ),
        event_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description('Filter based on specific events'),
          ),
        ),
        exclude_keyword_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description(
              'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EditorialImagesFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
            ),
          ),
        ),
        file_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SearchFileTypeSchema),
                ),
              ),
            ),
            v.description('Return only images having a specific file type.'),
          ),
        ),
        graphical_styles: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EditorialGraphicalStyleSchema),
                ),
              ),
            ),
            v.description('Filter based on graphical style of the image.'),
          ),
        ),
        graphical_styles_filter_type: v.optional(GraphicalStylesFilterTypeSchema),
        include_related_searches: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description(
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        minimum_size: v.optional(TeeShirtSizeSchema),
        number_of_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(NumberOfPeopleFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on the number of people in the image.'),
          ),
        ),
        orientations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageOrientationRequestSchema),
                ),
              ),
            ),
            v.description('Return only images with selected aspect ratios.'),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Request results starting at a page number (default is 1).'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
          v.metadata({ default: 30 }),
        ),
        phrase: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Search images using a search phrase.')),
        ),
        sort_order: v.optional(SortOrderSchema),
        specific_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'Return only images associated with specific people (using a comma-delimited list).',
            ),
          ),
        ),
        minimum_quality_rank: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
            ),
          ),
        ),
        facet_fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EditorialImageSearchFacetsFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '300',
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
          v.metadata({ default: 300 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
          'gi-country-code': v.pipe(
            v.string(),
            v.description(
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/videos/creative',
    describeRoute({
      description:
        'Use this endpoint to search premium stock video, from archival film to contemporary 4K and HD footage.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without\nbeing logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only \nassets that you have a license to use, you need to also include an authorization token in the header of your request.\nPlease consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens.\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search\nresponse results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family", \n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a \ndetailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family", \n\t\t"call_for_image",\n        "caption", \n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name", \n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "era",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files \nthat are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result \nset when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeVideoSearchResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Search for creative videos',
      tags: ['Search'],
    }),
    validator(
      'query',
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AgeOfPeopleFilterTypeSchema),
                ),
              ),
            ),
            v.description('Provides filtering according to the age of individuals in a video.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for videos by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        aspect_ratios: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(VideoAspectRatioFilterTypeSchema),
                ),
              ),
            ),
            v.description('Search for videos by specific aspect ratios.'),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description('Provides filtering by collection code.'),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        compositions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CompositionsFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on video composition.'),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        exclude_nudity: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Excludes videos containing nudity. The default is false.'),
        ),
        exclude_editorial_use_only: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
            ),
          ),
        ),
        exclude_keyword_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description(
              'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CreativeVideosFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        format_available: v.optional(VideoFormatsRequestSchema),
        frame_rates: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(VideoFrameRatesSchema),
                ),
              ),
            ),
            v.description('Provides filtering by video frame rate (frames/second).'),
          ),
        ),
        image_techniques: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageTechniquesFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on image technique.'),
          ),
        ),
        include_related_searches: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description(
              'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        license_models: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(LicenseModelVideoRequestSchema),
                ),
              ),
            ),
            v.description('Specifies the video licensing model(s).'),
          ),
        ),
        orientations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(VideoOrientationRequestSchema),
                ),
              ),
            ),
            v.description('Return only videos with selected orientations.'),
          ),
        ),
        min_clip_length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.description('Provides filtering by minimum length of video clip, in seconds'),
          v.metadata({ default: 0 }),
        ),
        max_clip_length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.description('Provides filtering by maximum length of video, in seconds'),
          v.metadata({ default: 0 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
          v.metadata({ default: 30 }),
        ),
        phrase: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('Free-text search query.'),
        ),
        safe_search: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
          ),
        ),
        sort_order: v.optional(CreativeVideoSortOrderSchema),
        release_status: v.optional(ReleaseStatusSchema),
        facet_fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CreateVideoSearchFacetsFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '300',
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
          v.metadata({ default: 300 }),
        ),
        include_facets: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        viewpoints: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ViewpointsFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on viewpoint.'),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
          'gi-country-code': v.pipe(
            v.string(),
            v.description(
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/videos/creative/by-image',
    describeRoute({
      description:
        "Search for **similar creative videos** by passing an `image_url` to an uploaded image/frame grab from a video OR an `asset_id` of an asset in our catalog.  All responses will have the `exclude_nudity` filter automatically applied.\n\n## Searching by URL\n\nBefore calling the search by image endpoint, an image or frame grab in JPEG format must be uploaded to `https://api.gettyimages.com/v3/search/by-image/uploads/{CLIENT_IMAGE.jpg}`, where the client defines the `{CLIENT_IMAGE.jpg}` portion of the URL.\n\nFor example, using cURL:\n\n``` sh\ncurl -i -X PUT https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg -H 'Content-Type: image/jpeg' -H 'Api-Key: API_KEY' --data-binary \"@testimage.jpg\"\n```\n\nOnce the image has been uploaded, use the full URL in the `image_url` parameter, e.g. `image_url=https://api.gettyimages.com/v3/search/by-image/uploads/my-test-image.jpg`.\n\n- Uploaded files must be 10MB or smaller\n- Uploads to the same URL will overwrite each other, so ensure that the client application is handling naming uniqueness appropriately.\n- Uploads expire after 24 hours.\n- Uploads and searches must be performed using the _same_ API Key.\n\n## Searching by asset id\n\nWhen searching by `asset_id`, any image or video asset id in the Getty/iStock catalog can be used as the source for similar videos.\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreativeVideoSearchResultsSchema) } },
          description: 'Success',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'AssetNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Search for creative videos based on url',
      tags: ['Search'],
    }),
    validator(
      'query',
      v.object({
        asset_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specifies the Getty video id to use in the search.'),
          ),
        ),
        exclude_editorial_use_only: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
            ),
          ),
        ),
        facet_fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CreateVideoSearchFacetsFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '300',
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
          v.metadata({ default: 300 }),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CreativeVideosFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        image_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Specifies the location of the image to use in the search.'),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Request results starting at a page number (default is 1).'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description(
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
          ),
          v.metadata({ default: 30 }),
        ),
        product_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
          'gi-country-code': v.pipe(
            v.string(),
            v.description(
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/videos/editorial',
    describeRoute({
      description:
        'Use this endpoint to search current and archival video clips of celebrities, newsmakers, and events.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\nSearch requests without a phrase parameter are not supported and may not always work.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family", \n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family", \n\t\t"call_for_image",\n        "caption", \n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name", \n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EditorialVideoSearchResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
      },
      summary: 'Search for editorial videos',
      tags: ['Search'],
    }),
    validator(
      'query',
      v.object({
        age_of_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AgeOfPeopleFilterTypeSchema),
                ),
              ),
            ),
            v.description('Provides filtering according to the age of individuals in a video.'),
          ),
        ),
        artists: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search for videos by specific artists (free-text, comma-separated list of artists).',
            ),
          ),
        ),
        aspect_ratios: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(VideoAspectRatioFilterTypeSchema),
                ),
              ),
            ),
            v.description('Search for videos by specific aspect ratios.'),
          ),
        ),
        collection_codes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description('Provides filtering by collection code.'),
          ),
        ),
        collections_filter_type: v.optional(CollectionsFilterTypeSchema),
        compositions: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CompositionsFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on video composition.'),
          ),
        ),
        download_product: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
            ),
          ),
        ),
        editorial_video_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EditorialVideoTypeSchema),
                ),
              ),
            ),
            v.description('Allows filtering by types of video.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EditorialVideosFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        format_available: v.optional(VideoFormatsRequestSchema),
        frame_rates: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(VideoFrameRatesSchema),
                ),
              ),
            ),
            v.description('Provides filtering by video frame rate (frames/second).'),
          ),
        ),
        image_techniques: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageTechniquesFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on image technique.'),
          ),
        ),
        include_related_searches: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Specifies whether or not to include related searches in the response. The default is false.',
          ),
        ),
        keyword_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                ),
              ),
            ),
            v.description(
              'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
            ),
          ),
        ),
        min_clip_length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.description('Provides filtering by minimum length of video clip, in seconds'),
          v.metadata({ default: 0 }),
        ),
        max_clip_length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.description('Provides filtering by maximum length of video clip, in seconds'),
          v.metadata({ default: 0 }),
        ),
        orientations: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(VideoOrientationRequestSchema),
                ),
              ),
            ),
            v.description('Return only videos with selected orientations.'),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
          v.metadata({ default: 30 }),
        ),
        phrase: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('Free-text search query.'),
        ),
        sort_order: v.optional(SortOrderSchema),
        specific_people: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description("Allows filtering by specific peoples' names."),
          ),
        ),
        release_status: v.optional(ReleaseStatusSchema),
        facet_fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(EditorialVideoSearchFacetsFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
            ),
          ),
        ),
        include_facets: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Specifies whether or not to include facets in the result set. Default is "false".',
            ),
          ),
        ),
        facet_max_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '300',
          ),
          v.description(
            'Specifies the maximum number of facets to return per type. Default is 300.',
          ),
          v.metadata({ default: 300 }),
        ),
        viewpoints: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ViewpointsFilterTypeSchema),
                ),
              ),
            ),
            v.description('Filter based on viewpoint.'),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
          'gi-country-code': v.pipe(
            v.string(),
            v.description(
              'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/usage-batches/:id',
    describeRoute({
      description:
        "# Report Usage\n\nUse this endpoint to report the usages of a set of assets. The count of assets submitted in a single batch to this endpoint is limited to 1000. Note that all asset Ids specified must be valid or the operation will fail causing no usages to be recorded. In this case, you will need to remove the invalid asset Ids from the query request and re-submit the query.\n\n##  Quickstart\n\nYou'll need an API key and a [Resource Owner Grant](http://developers.gettyimages.com/en/authorization-faq.html) access token to use this resource.\nPlease see our [Getting Started](http://developers.gettyimages.com/en/getting-started.html) page for more information on how to sign up for an API key. \n\n_Note_: Date of use can be in any unambiguous date format.\n",
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ReportUsageBatchResponseSchema) } },
          description: 'Success - All usages reported were successfully recorded.',
        },
        '400': {
          description:
            'InvalidRequest - The content of the request was invalid. Most commonly this is due to either too many assets specified, no assets or invalid JSON.',
        },
        '401': {
          description: 'AuthorizationTokenRequired - Authorization token was missing or not valid.',
        },
        '403': { description: 'UnauthorizedToReportUsage' },
        '409': { description: 'TransactionIdDuplicated' },
      },
      summary: 'Report usage of assets via a batch format.',
      tags: ['Usage'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('Specifies a unique batch transaction id to identify the report.'),
        ),
      }),
    ),
    validator('json', ReportUsageBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos',
    describeRoute({
      description:
        'Use this endpoint to return detailed video metadata for all the specified video ids.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n      {\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ],\n        "key_frames": [\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            },\n            {\n              "uri": "<link>"\n            }\n        ]\n      }\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'VideosNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Get metadata for multiple videos by supplying multiple video ids',
      tags: ['Videos'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ids: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description(
              'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
            ),
          ),
          fields: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(VideoDetailFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id',
    describeRoute({
      description:
        'Use this endpoint to return detailed video metadata for the specified video id.\n\nYou\'ll need an API key and access token to use this resource.\n\nYou can show different information in the response by specifying values on the "fields" parameter (see details below).\nYou can search with only an API key, and that will give you search results that are equivalent to doing a search on the GettyImages.com site without being logged in (anonymous search).  If you are a Getty Images API customer and would like to ensure that your API searches return only assets that you have a license to use, you need to also include an authorization token in the header of your request.  Please consult our [Authorization FAQ](http://developers.gettyimages.com/en/authorization-faq.html) for more information on authorization tokens, and our [Authorization Workflows](https://github.com/gettyimages/gettyimages-api/blob/master/OAuth2Workflow.md) for code examples of getting a token.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "display_sizes": [\n        {\n            "is_watermarked": <boolean>,\n            "name": "comp",\n            "uri": "<link>"\n        },\n        {\n            "is_watermarked": <boolean>,\n            "name": "preview",\n            "uri": "<link>"\n        },\n        {\n            "is_watermarked": <boolean>,\n            "name": "thumb",\n            "uri": "<link>"\n        }\n    ],\n    "key_frames": [\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        },\n        {\n            "uri": "<link>"\n        }\n    ]\n}\n```\n\n## Request Usage Considerations\n\n- Specifying the "entity_details" response field can have significant performance implications. The field should be used only when necessary.\n',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'VideosNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Get metadata for a single video by supplying one video id',
      tags: ['Videos'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.nullable(v.string()),
          v.description('A video id. For more than one video please use the /v3/video endpoint.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(VideoDetailFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id/downloadhistory',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetDownloadHistoryResultsSchema) } },
          description: 'OK',
        },
        '400': { description: 'Bad request' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'VideosNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: "Returns information about a customer's download history for a specific asset",
      tags: ['Videos'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.nullable(v.string()), v.description('A video id.')) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          company_downloads: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id/same-series',
    describeRoute({
      description:
        'This endpoint will provide the list of videos, if any exist, from the same series as the specified creative asset id. These images are typically from the same photo shoot. This functionality will not work for editorial assets.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos":\n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```\n',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'VideosNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Retrieve creative videos from the same series',
      tags: ['Videos'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.nullable(v.string()), v.description('Identifies an existing video')),
      }),
    ),
    validator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AssociatedVideoDetailFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/videos/:id/similar',
    describeRoute({
      description:
        'This endpoint will provide a list of videos that are similar to the specified asset id.\n\nYou\'ll need an API key and access token to use this resource.\n\n## Working with Fields Sets\n\nFields sets are used in the **fields** request parameter to receive a suite of metadata fields. The following fields sets are available:\n\n#### Summary Fields Set\n\nThe **summary_set** query string parameter fields value represents a small batch of metadata fields that are often used to build search response results. The following fields are provided for every video in your result set when you include **summary_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "asset_family",\n        "caption",\n        "collection_code",\n        "collection_name",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "license_model",\n        "title"\n    ]\n}\n```\n\n#### Detail Fields Set\n\nThe **detail_set** query string parameter fields value represents a large batch of metadata fields that are often used to build a detailed view of videos. The following fields are provided for every video in your result set when you include **detail_set** in your request.\n\n```\n{\n    "videos": \n    [\n        "allowed_use",\n        "artist",\n        "asset_family",\n\t\t"call_for_image",\n        "caption",\n        "clip_length",\n        "collection_code",\n        "collection_id",\n        "collection_name",\n        "color_type",\n        "copyright",\n        "date_created",\n        "display_sizes":\n        [\n            {\n                "name": "comp"\n            },\n            {\n                "name": "preview"\n            },\n            {\n                "name": "thumb"\n            }\n        ],\n        "download_sizes",\n        "era",\n        "event_ids",\n        "license_model",\n        "mastered_to",\n        "originally_shot_on",\n        "product_types",\n        "quality_rank",\n        "shot_speed",\n        "source",\n        "title"\n    ]\n}\n```\n\n#### Display Fields Set\n\nThe **display_set** query string parameter fields value represents the fields that provide you with URLs for the low resolution files that are most frequently used to build a UI displaying search results. The following fields are provided for every video in your result set when you include **display_set** in your request.\n\nThe URI provided is subject to change at any time and must be used as-is with no modification.\n\n```\n{\n    "videos":\n    [\n        "display_sizes": \n        [\n            {\n                "is_watermarked": <boolean>,\n                "name": "comp",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "preview",\n                "uri": "<link>"\n            },\n            {\n                "is_watermarked": <boolean>,\n                "name": "thumb",\n                "uri": "<link>"\n            }\n        ]\n    ]\n}\n```',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'InvalidParameterValue' },
        '401': { description: 'AuthorizationTokenRequired' },
        '403': { description: 'UnauthorizedDisplaySize' },
        '404': { description: 'VideosNotFound' },
        '500': { description: 'InvalidIStockCollection' },
      },
      summary: 'Retrieve similar videos',
      tags: ['Videos'],
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.nullable(v.string()), v.description('A video id.')) }),
    ),
    validator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(AssociatedVideoDetailFieldValuesSchema),
                ),
              ),
            ),
            v.description(
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.description('Identifies page to return. Default is 1.'),
          v.metadata({ default: 1 }),
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '30',
          ),
          v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.string(),
            v.description(
              'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
