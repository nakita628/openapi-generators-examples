import { Elysia, t } from 'elysia'
import {
  AiDisclosureItemSchema,
  AiDisclosuresSchema,
  AiDisclosuresUpdateSchema,
  BoardOwnerSchema,
  CarouselSlotSchema,
  ContentTypeSchema,
  CreativeTypeSchema,
  DataStatusSchema,
  ImageDetailsSchema,
  ImageMetadataSchema,
  ImageSizeSchema,
  IneligibleProductTagErrorItemSchema,
  IneligibleProductTagReasonSchema,
  IneligibleProductTagsErrorDetailsSchema,
  PinSchema,
  PinAnalyticsDailyMetricsSchema,
  PinAnalyticsMetricsResponseSchema,
  PinAnalyticsResponseSchema,
  PinBaseSchema,
  PinCreateSchema,
  PinMediaSchema,
  PinMediaMetadataSchema,
  PinMediaSourceSchema,
  PinMediaSourceImageBase64Schema,
  PinMediaSourceImageURLSchema,
  PinMediaSourceImagesBase64Schema,
  PinMediaSourceImagesBase64ItemSchema,
  PinMediaSourceImagesURLSchema,
  PinMediaSourceImagesURLItemSchema,
  PinMediaSourcePinURLSchema,
  PinMediaSourceVideoIDSchema,
  PinMediaWithImageSchema,
  PinMediaWithImageAndVideoSchema,
  PinMediaWithImagesSchema,
  PinMediaWithVideoSchema,
  PinMediaWithVideosSchema,
  PinUpdateSchema,
  PinsSaveRequestCreateSchema,
  PinterestLibErrorSchema,
  ProductTagItemSchema,
  ProductTagsBulkAddRequestSchema,
  ProductTagsBulkDeleteRequestSchema,
  ProductTagsErrorSchema,
  ProductTagsResponseSchema,
  VideoMetadataWithItemTypeSchema,
} from '../../components/schemas'
import { PinsModel } from './model'

export const pins = new Elysia()
  .model({
    AiDisclosureItem: AiDisclosureItemSchema,
    AiDisclosures: AiDisclosuresSchema,
    AiDisclosuresUpdate: AiDisclosuresUpdateSchema,
    BoardOwner: BoardOwnerSchema,
    CarouselSlot: CarouselSlotSchema,
    ContentType: ContentTypeSchema,
    CreativeType: CreativeTypeSchema,
    DataStatus: DataStatusSchema,
    ImageDetails: ImageDetailsSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageSize: ImageSizeSchema,
    IneligibleProductTagErrorItem: IneligibleProductTagErrorItemSchema,
    IneligibleProductTagReason: IneligibleProductTagReasonSchema,
    IneligibleProductTagsErrorDetails: IneligibleProductTagsErrorDetailsSchema,
    Pin: PinSchema,
    PinAnalyticsDailyMetrics: PinAnalyticsDailyMetricsSchema,
    PinAnalyticsMetricsResponse: PinAnalyticsMetricsResponseSchema,
    PinAnalyticsResponse: PinAnalyticsResponseSchema,
    PinBase: PinBaseSchema,
    PinCreate: PinCreateSchema,
    PinMedia: PinMediaSchema,
    PinMediaMetadata: PinMediaMetadataSchema,
    PinMediaSource: PinMediaSourceSchema,
    PinMediaSourceImageBase64: PinMediaSourceImageBase64Schema,
    PinMediaSourceImageURL: PinMediaSourceImageURLSchema,
    PinMediaSourceImagesBase64: PinMediaSourceImagesBase64Schema,
    PinMediaSourceImagesBase64Item: PinMediaSourceImagesBase64ItemSchema,
    PinMediaSourceImagesURL: PinMediaSourceImagesURLSchema,
    PinMediaSourceImagesURLItem: PinMediaSourceImagesURLItemSchema,
    PinMediaSourcePinURL: PinMediaSourcePinURLSchema,
    PinMediaSourceVideoID: PinMediaSourceVideoIDSchema,
    PinMediaWithImage: PinMediaWithImageSchema,
    PinMediaWithImageAndVideo: PinMediaWithImageAndVideoSchema,
    PinMediaWithImages: PinMediaWithImagesSchema,
    PinMediaWithVideo: PinMediaWithVideoSchema,
    PinMediaWithVideos: PinMediaWithVideosSchema,
    PinUpdate: PinUpdateSchema,
    PinsSaveRequestCreate: PinsSaveRequestCreateSchema,
    PinterestLibError: PinterestLibErrorSchema,
    ProductTagItem: ProductTagItemSchema,
    ProductTagsBulkAddRequest: ProductTagsBulkAddRequestSchema,
    ProductTagsBulkDeleteRequest: ProductTagsBulkDeleteRequestSchema,
    ProductTagsError: ProductTagsErrorSchema,
    ProductTagsResponse: ProductTagsResponseSchema,
    VideoMetadataWithItemType: VideoMetadataWithItemTypeSchema,
  })
  .get('/pins', ({ query }) => { throw new Error('Not implemented') }, {
    query: PinsModel.pinsListQuery,
    response: {
      200: PinsModel.pinsListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['pins'],
      summary: 'List Pins',
      description:
        '    Get a list of the Pins owned by the "operation user_account".\n    - By default, the "operation user_account" is the token user_account.\n    - All Pins owned by the "operation user_account" are included, regardless of who owns the board they are on.\n\n    Optional: Business Access: Specify an `ad_account_id` to use the owner of that ad_account as the "operation user_account".\n\n    Disclaimer: There are known performance issues when filtering by field `creative_type` and including protected pins.\n    If your request is timing out in this scenario, we encourage you to use [GET List Pins on Board](/docs/api/v5/#operation/boards/list_pins).',
      operationId: 'pins/list',
      security: [
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
    },
  })
  .post('/pins', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: PinsModel.pinsCreateQuery,
    body: 'PinCreate',
    response: {
      200: 'Pin',
      201: 'Pin',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['pins'],
      summary: 'Create Pin',
      description:
        ' Create a Pin on a board or board section owned by the "operation user_account".\n\n Note: If the current "operation user_account" (defined by the access token) has access to another user\'s Ad Accounts via Pinterest Business Access, you can modify your request to make use of the current operation_user_account\'s permissions to those Ad Accounts by including the ad_account_id in the path parameters for the request (e.g. .../?ad_account_id=12345&...).\n\n- This function is intended solely for publishing new content created by the user. If you are interested in saving content created by others to your Pinterest boards, sometimes called \'curated content\', please use our [Save button](/docs/web-features/add-ons-overview/) instead. For more tips on creating fresh content for Pinterest, review our [Content App Solutions Guide](/docs/api-features/content-overview/).\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-image-pins)** about image Pin creation.',
      operationId: 'pins/create',
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
        { client_credentials: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
      ],
    },
  })
  .get('/pins/analytics', ({ query }) => { throw new Error('Not implemented') }, {
    query: PinsModel.multiPinsAnalyticsQuery,
    response: {
      200: PinsModel.multiPinsAnalyticsResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['pins'],
      summary: 'Get multiple Pin analytics',
      description:
        '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nGet analytics for multiple pins owned by the "operation user_account" - or on a group board that has been shared with this account.\n- The maximum number of pins supported in a single request is 100.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Admin, Analyst.\n- For Pins on secret boards: Admin.\n\nIf Pin was created before `2023-03-20` lifetime metrics will only be available for Video and Idea Pin formats. Lifetime metrics are available for all Pin formats since then.',
      operationId: 'multi_pins/analytics',
      security: [
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
    },
  })
  .get('/pins/:pin_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PinsModel.pinsGetParams,
    query: PinsModel.pinsGetQuery,
    response: {
      200: 'Pin',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['pins'],
      summary: 'Get Pin',
      description:
        '  Get a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.\n  - By default, the "operation user_account" is the token user_account.\n\n  Optional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n  - For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n  - For Pins on secret boards: Owner, Admin.',
      operationId: 'pins/get',
      security: [
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
    },
  })
  .delete('/pins/:pin_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PinsModel.pinsDeleteParams,
    query: PinsModel.pinsDeleteQuery,
    response: {
      200: 'Pin',
      204: t.Void(),
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['pins'],
      summary: 'Delete Pin',
      description:
        '  Delete a Pins owned by the "operation user_account" - or on a group board that has been shared with this account.\n  - By default, the "operation user_account" is the token user_account.\n\n  Optional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n  - For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n  - For Pins on secret boards: Owner, Admin.',
      operationId: 'pins/delete',
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
        { client_credentials: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
      ],
    },
  })
  .patch('/pins/:pin_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PinsModel.pinsUpdateParams,
    query: PinsModel.pinsUpdateQuery,
    body: 'PinUpdate',
    response: {
      200: 'Pin',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['pins'],
      summary: 'Update Pin',
      description:
        'Update a pin owned by the "operating user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n- For Pins on secret boards: Owner, Admin.\n\n**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
      operationId: 'pins/update',
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
        { client_credentials: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] },
      ],
    },
  })
  .get('/pins/:pin_id/analytics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PinsModel.pinsAnalyticsParams,
    query: PinsModel.pinsAnalyticsQuery,
    response: {
      200: 'PinAnalyticsResponse',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['pins'],
      summary: 'Get Pin analytics',
      description:
        'Get analytics for a Pin owned by the "operation user_account" - or on a group board that has been shared with this account.\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Admin, Analyst.\n- For Pins on secret boards: Admin.\n\nIf Pin was created before `2023-03-20` lifetime metrics will only be available for Video and Idea Pin formats. Lifetime metrics are available for all Pin formats since then.',
      operationId: 'pins/analytics',
      security: [
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
    },
  })
  .get('/pins/:pin_id/product_tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PinsModel.productTagsListParams,
    query: PinsModel.productTagsListQuery,
    response: {
      200: 'ProductTagsResponse',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['product_tags'],
      summary: 'Get product tags for pin',
      description:
        'Retrieve all product tags for a pin.\n- Returns an empty array if the pin has no product tags.',
      operationId: 'product_tags/list',
      security: [{ pinterest_oauth2: ['boards:read', 'pins:read'] }],
    },
  })
  .post('/pins/:pin_id/product_tags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PinsModel.productTagsBulkAddParams,
    query: PinsModel.productTagsBulkAddQuery,
    body: 'ProductTagsBulkAddRequest',
    response: {
      200: 'ProductTagsResponse',
      400: 'ProductTagsError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['product_tags'],
      summary: 'Add product tags to pin',
      description:
        'Add product tags to a pin. Product tags allow you to tag product pins onto a hero pin.\n- Maximum 24 product tags can be added in a single request.\n- Duplicate pin_ids in the request will result in an error.\n- If any product tag fails eligibility check, the entire request fails (all-or-nothing).\n- If a product tag is already tagged on the pin, it is treated as a no-op success.',
      operationId: 'product_tags/bulk_add',
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] }],
    },
  })
  .post('/pins/:pin_id/product_tags/bulk-delete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PinsModel.productTagsBulkDeleteParams,
    query: PinsModel.productTagsBulkDeleteQuery,
    body: 'ProductTagsBulkDeleteRequest',
    response: {
      204: t.Void(),
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['product_tags'],
      summary: 'Delete product tags from pin',
      description:
        'Delete product tags from a pin.\n- If a product tag is not found on the pin, it is treated as a no-op success.',
      operationId: 'product_tags/bulk_delete',
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] }],
    },
  })
  .post('/pins/:pin_id/save', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PinsModel.pinsSaveParams,
    query: PinsModel.pinsSaveQuery,
    body: 'PinsSaveRequestCreate',
    response: {
      201: 'Pin',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['pins'],
      summary: 'Save Pin',
      description:
        'Save a Pin on a board or board section owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account:\n\n- For Pins on public or protected boards: Owner, Admin, Analyst, Campaign Manager.\n- For Pins on secret boards: Owner, Admin.\n\n- Any Pin type can be saved: image Pin, video Pin, Idea Pin, product Pin, etc.\n- Any public Pin can be saved given a pin ID.',
      operationId: 'pins/save',
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write', 'pins:read', 'pins:write'] }],
    },
  })
