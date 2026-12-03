import { Elysia, t } from 'elysia'
import {
  BatchInputPublicCampaignBatchUpdateItemSchema,
  BatchInputPublicCampaignDeleteInputSchema,
  BatchInputPublicCampaignInputSchema,
  BatchInputPublicCampaignReadInputSchema,
  BatchResponsePublicCampaignSchema,
  BatchResponsePublicCampaignWithAssetsSchema,
  BatchResponsePublicCampaignWithAssetsWithErrorsSchema,
  BatchResponsePublicCampaignWithErrorsSchema,
  CollectionResponseContactReferenceForwardPagingSchema,
  CollectionResponsePublicCampaignAssetSchema,
  CollectionResponsePublicCampaignAssetForwardPagingSchema,
  CollectionResponseStringNoPagingSchema,
  CollectionResponseWithTotalPublicCampaignSchema,
  ContactReferenceSchema,
  ErrorDetailSchema,
  ForwardPagingSchema,
  MetricsCountersSchema,
  NextPageSchema,
  PagingSchema,
  PreviousPageSchema,
  PublicBudgetItemSchema,
  PublicBudgetItemInputSchema,
  PublicBudgetTotalsSchema,
  PublicBusinessUnitSchema,
  PublicCampaignSchema,
  PublicCampaignAssetSchema,
  PublicCampaignBatchUpdateItemSchema,
  PublicCampaignCloneInputSchema,
  PublicCampaignCloneResponseSchema,
  PublicCampaignDeleteInputSchema,
  PublicCampaignInputSchema,
  PublicCampaignReadInputSchema,
  PublicCampaignWithAssetsSchema,
  PublicSpendItemSchema,
  PublicSpendItemInputSchema,
  RevenueAttributionAggregateSchema,
  StandardErrorSchema,
} from '../../components/schemas'
import { MarketingModel } from './model'

export const marketing = new Elysia()
  .model({
    BatchInputPublicCampaignBatchUpdateItem: BatchInputPublicCampaignBatchUpdateItemSchema,
    BatchInputPublicCampaignDeleteInput: BatchInputPublicCampaignDeleteInputSchema,
    BatchInputPublicCampaignInput: BatchInputPublicCampaignInputSchema,
    BatchInputPublicCampaignReadInput: BatchInputPublicCampaignReadInputSchema,
    BatchResponsePublicCampaign: BatchResponsePublicCampaignSchema,
    BatchResponsePublicCampaignWithAssets: BatchResponsePublicCampaignWithAssetsSchema,
    BatchResponsePublicCampaignWithAssetsWithErrors:
      BatchResponsePublicCampaignWithAssetsWithErrorsSchema,
    BatchResponsePublicCampaignWithErrors: BatchResponsePublicCampaignWithErrorsSchema,
    CollectionResponseContactReferenceForwardPaging:
      CollectionResponseContactReferenceForwardPagingSchema,
    CollectionResponsePublicCampaignAsset: CollectionResponsePublicCampaignAssetSchema,
    CollectionResponsePublicCampaignAssetForwardPaging:
      CollectionResponsePublicCampaignAssetForwardPagingSchema,
    CollectionResponseStringNoPaging: CollectionResponseStringNoPagingSchema,
    CollectionResponseWithTotalPublicCampaign: CollectionResponseWithTotalPublicCampaignSchema,
    ContactReference: ContactReferenceSchema,
    ErrorDetail: ErrorDetailSchema,
    ForwardPaging: ForwardPagingSchema,
    MetricsCounters: MetricsCountersSchema,
    NextPage: NextPageSchema,
    Paging: PagingSchema,
    PreviousPage: PreviousPageSchema,
    PublicBudgetItem: PublicBudgetItemSchema,
    PublicBudgetItemInput: PublicBudgetItemInputSchema,
    PublicBudgetTotals: PublicBudgetTotalsSchema,
    PublicBusinessUnit: PublicBusinessUnitSchema,
    PublicCampaign: PublicCampaignSchema,
    PublicCampaignAsset: PublicCampaignAssetSchema,
    PublicCampaignBatchUpdateItem: PublicCampaignBatchUpdateItemSchema,
    PublicCampaignCloneInput: PublicCampaignCloneInputSchema,
    PublicCampaignCloneResponse: PublicCampaignCloneResponseSchema,
    PublicCampaignDeleteInput: PublicCampaignDeleteInputSchema,
    PublicCampaignInput: PublicCampaignInputSchema,
    PublicCampaignReadInput: PublicCampaignReadInputSchema,
    PublicCampaignWithAssets: PublicCampaignWithAssetsSchema,
    PublicSpendItem: PublicSpendItemSchema,
    PublicSpendItemInput: PublicSpendItemInputSchema,
    RevenueAttributionAggregate: RevenueAttributionAggregateSchema,
    StandardError: StandardErrorSchema,
  })
  .get('/marketing/campaigns/2026-09', ({ query }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.getMarketingCampaigns202609Query,
    response: { 200: 'CollectionResponseWithTotalPublicCampaign', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve campaigns',
      description:
        'Retrieve a page of marketing campaigns from your HubSpot account. This endpoint allows you to sort, filter, and paginate through campaigns, making it useful for managing and analyzing your marketing efforts.',
      operationId: 'get-/marketing/campaigns/2026-09',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .post('/marketing/campaigns/2026-09', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicCampaignInput',
    response: { 201: 'PublicCampaign', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create a campaign',
      description:
        "Create a campaign with the specified properties and receive a copy of the object, including its ID. Read-only and non-existent properties will result in a 400 error. Note: The 'hs_goal' property is deprecated and will be ignored if provided.",
      operationId: 'post-/marketing/campaigns/2026-09',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .get('/marketing/campaigns/2026-09/asset-types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponseStringNoPaging', default: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve asset types',
      description:
        'List all supported campaign asset types. This endpoint allows you to retrieve a list of asset types that can be used in campaigns, which is useful for understanding the available options when creating or managing campaign assets.',
      operationId: 'get-/marketing/campaigns/2026-09/asset-types',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .post('/marketing/campaigns/2026-09/batch/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputPublicCampaignDeleteInput',
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Batch archive campaigns',
      description:
        'Delete a batch of campaigns using their identifiers. This endpoint allows you to efficiently remove multiple campaigns at once, streamlining the process of managing campaign data. It is particularly useful for cleaning up outdated or unnecessary campaigns in bulk.',
      operationId: 'post-/marketing/campaigns/2026-09/batch/archive',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .post('/marketing/campaigns/2026-09/batch/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputPublicCampaignInput',
    response: {
      201: 'BatchResponsePublicCampaign',
      207: 'BatchResponsePublicCampaignWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Batch create campaigns',
      description:
        "Create a batch of marketing campaigns with specified properties. This endpoint allows for the creation of multiple campaigns in a single request. Note that the 'hs_goal' property is deprecated and will be ignored if included in the request.",
      operationId: 'post-/marketing/campaigns/2026-09/batch/create',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .post('/marketing/campaigns/2026-09/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MarketingModel.postMarketingCampaigns202609BatchReadQuery,
    body: 'BatchInputPublicCampaignReadInput',
    response: {
      200: 'BatchResponsePublicCampaignWithAssets',
      207: 'BatchResponsePublicCampaignWithAssetsWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Batch retrieve campaigns',
      description:
        'Retrieve a batch of campaigns using specified parameters. This endpoint allows you to filter campaigns by date range and select specific properties to include in the response. It is useful for obtaining detailed information about multiple campaigns at once.',
      operationId: 'post-/marketing/campaigns/2026-09/batch/read',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .post('/marketing/campaigns/2026-09/batch/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputPublicCampaignBatchUpdateItem',
    response: {
      200: 'BatchResponsePublicCampaign',
      207: 'BatchResponsePublicCampaignWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Batch update campaigns',
      description:
        "Update a batch of campaigns with the specified properties. This endpoint allows you to modify multiple campaigns in a single request. Note: The 'hs_goal' property is deprecated and will be ignored if provided.",
      operationId: 'post-/marketing/campaigns/2026-09/batch/update',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .post('/marketing/campaigns/2026-09/clone', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicCampaignCloneInput',
    response: { 201: 'PublicCampaignCloneResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Clone a campaign',
      description:
        'Clone a campaign identified by sourceCampaignGuid in the request body. The cloned campaign will have its own GUID and the provided properties. Asset cloning is performed asynchronously. Use the clone-status endpoint to check progress.',
      operationId:
        'post-/marketing/campaigns/2026-09/clone_/marketing/campaigns/2026-09-beta/clone',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .get('/marketing/campaigns/2026-09/clone/asset-types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CollectionResponseStringNoPaging', default: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve cloneable asset types',
      description:
        'List the portal-wide asset types that can be cloned in a campaign clone operation.',
      operationId:
        'get-/marketing/campaigns/2026-09/clone/asset-types_/marketing/campaigns/2026-09-beta/clone/asset-types',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .get('/marketing/campaigns/2026-09/clone/:campaignGuid/status', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      MarketingModel.getMarketingCampaigns202609CloneCampaignGuidStatusMarketingCampaigns202609BetaCloneCampaignGuidStatusParams,
    response: { 200: 'PublicCampaignCloneResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve clone status',
      description:
        'Check the status of an asynchronous campaign clone operation. The campaignGuid path parameter should be the GUID of the new campaign returned by the clone endpoint.',
      operationId:
        'get-/marketing/campaigns/2026-09/clone/{campaignGuid}/status_/marketing/campaigns/2026-09-beta/clone/{campaignGuid}/status',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .get('/marketing/campaigns/2026-09/:campaignGuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingCampaigns202609CampaignGuidParams,
    query: MarketingModel.getMarketingCampaigns202609CampaignGuidQuery,
    response: { 200: 'PublicCampaignWithAssets', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve a campaign',
      description:
        "Retrieve details of a specific marketing campaign identified by its internal ID. This endpoint allows you to access campaign information and associated assets. It is useful for obtaining campaign data for analysis or reporting purposes. If the properties to be returned are not defined with the 'properties' query parameter, the response will include an empty properties map. ",
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .delete('/marketing/campaigns/2026-09/:campaignGuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.deleteMarketingCampaigns202609CampaignGuidParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete a campaign',
      description:
        'Delete a specified campaign from the system. This operation will remove the campaign identified by the given campaignGuid from your HubSpot account.',
      operationId: 'delete-/marketing/campaigns/2026-09/{campaignGuid}',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .patch('/marketing/campaigns/2026-09/:campaignGuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.patchMarketingCampaigns202609CampaignGuidParams,
    body: 'PublicCampaignInput',
    response: { 200: 'PublicCampaign', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update a campaign',
      description:
        "Perform a partial update of a campaign identified by the specified ID. Provided property values will be overwritten. Read-only and non-existent properties will result in a 400 error. Property values can be cleared by passing an empty string. Note: The 'hs_goal' property is deprecated and will be ignored if provided.",
      operationId: 'patch-/marketing/campaigns/2026-09/{campaignGuid}',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .get('/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingCampaigns202609CampaignGuidAssetsAssetTypeParams,
    query: MarketingModel.getMarketingCampaigns202609CampaignGuidAssetsAssetTypeQuery,
    response: { 200: 'CollectionResponsePublicCampaignAssetForwardPaging', default: t.Void() },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve assets',
      description:
        'List all assets of a specific campaign by asset type. This endpoint allows you to retrieve various assets associated with a campaign, filtered by the type of asset. It supports pagination to handle large sets of results.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MarketingModel.putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Assets'],
        summary: 'Add asset',
        description:
          'Associate an asset with a specific campaign. This operation links an asset of a specified type and ID to a campaign identified by its unique campaignGuid. It is useful for organizing and managing campaign assets within HubSpot. \n\nIf an asset has just been created, a 400 error may appear in the response when trying to add the new asset. It is recommended to wait a few minutes before trying again. ',
        operationId: 'put-/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
        security: [{ oauth2: ['marketing.campaigns.write'] }],
      },
    },
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: MarketingModel.deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Assets'],
        summary: 'Remove asset',
        description:
          "Disassociate an asset from a specified campaign. This operation removes the link between the asset and the campaign, effectively detaching the asset from the campaign's context.",
        operationId:
          'delete-/marketing/campaigns/2026-09/{campaignGuid}/assets/{assetType}/{assetId}',
        security: [{ oauth2: ['marketing.campaigns.write'] }],
      },
    },
  )
  .post('/marketing/campaigns/2026-09/:campaignGuid/budget', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.postMarketingCampaigns202609CampaignGuidBudgetParams,
    body: 'PublicBudgetItemInput',
    response: { 201: 'PublicBudgetItem', default: t.Void() },
    detail: {
      tags: ['Budget'],
      summary: 'Add budget item',
      description:
        'Add a new budget item to the specified campaign. This endpoint allows you to associate financial allocations with a campaign, enabling better tracking and management of campaign budgets.',
      operationId: 'post-/marketing/campaigns/2026-09/{campaignGuid}/budget',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .get('/marketing/campaigns/2026-09/:campaignGuid/budget/totals', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingCampaigns202609CampaignGuidBudgetTotalsParams,
    response: { 200: 'PublicBudgetTotals', default: t.Void() },
    detail: {
      tags: ['Budget'],
      summary: 'Retrieve budget details',
      description:
        'Retrieve detailed budget and spending information, including totals, for a specific marketing campaign. This endpoint provides insights into the financial aspects of a campaign, helping users to manage and analyze budget allocations and spending patterns effectively.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/budget/totals',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .get('/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingCampaigns202609CampaignGuidBudgetBudgetIdParams,
    response: { 200: 'PublicBudgetItem', default: t.Void() },
    detail: {
      tags: ['Budget'],
      summary: 'Retrieve budget item',
      description:
        'Retrieve a specific budget item associated with a campaign using its unique budget ID. This endpoint is useful for accessing detailed information about a particular budget item within a campaign, allowing for review and analysis of budget allocations.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .put('/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.putMarketingCampaigns202609CampaignGuidBudgetBudgetIdParams,
    body: 'PublicBudgetItemInput',
    response: { 200: 'PublicBudgetItem', default: t.Void() },
    detail: {
      tags: ['Budget'],
      summary: 'Update budget item',
      description:
        'Update a specific budget item by ID within a marketing campaign. This endpoint allows you to modify the details of a budget item associated with a campaign, identified by its unique campaignGuid and budgetId. Use this to adjust budget allocations or update budget-related information for a campaign.',
      operationId: 'put-/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .delete('/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.deleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Budget'],
      summary: 'Delete budget item',
      description:
        'Delete a specific budget item by its ID from a campaign. This operation is useful for removing budget allocations that are no longer needed or were added in error.',
      operationId: 'delete-/marketing/campaigns/2026-09/{campaignGuid}/budget/{budgetId}',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/contacts/:contactType',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        MarketingModel.getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeParams,
      query: MarketingModel.getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeQuery,
      response: { 200: 'CollectionResponseContactReferenceForwardPaging', default: t.Void() },
      detail: {
        tags: ['Reports'],
        summary: 'Retrieve contact IDs',
        description:
          'Fetch the list of contact IDs for the specified campaign and contact type. This endpoint allows you to retrieve contact information associated with a particular campaign, filtered by the type of contact. It supports pagination and date filtering to manage large sets of data effectively.',
        operationId:
          'get-/marketing/campaigns/2026-09/{campaignGuid}/reports/contacts/{contactType}',
        security: [{ oauth2: ['marketing.campaigns.read'] }],
      },
    },
  )
  .get('/marketing/campaigns/2026-09/:campaignGuid/reports/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingCampaigns202609CampaignGuidReportsMetricsParams,
    query: MarketingModel.getMarketingCampaigns202609CampaignGuidReportsMetricsQuery,
    response: { 200: 'MetricsCounters', default: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Retrieve metrics',
      description:
        'Fetch the metrics of a specific marketing campaign using its unique identifier. This endpoint allows you to gather insights into campaign performance over a specified date range.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/reports/metrics',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .get('/marketing/campaigns/2026-09/:campaignGuid/reports/revenue', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingCampaigns202609CampaignGuidReportsRevenueParams,
    query: MarketingModel.getMarketingCampaigns202609CampaignGuidReportsRevenueQuery,
    response: { 200: 'RevenueAttributionAggregate', default: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Retrieve revenue report',
      description:
        'Fetch revenue attribution report data for a specific campaign. This endpoint allows you to retrieve detailed revenue attribution metrics, which can be filtered by attribution model and date range. This data is useful for analyzing the financial impact of marketing campaigns.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/reports/revenue',
      security: [
        { oauth2: ['marketing.campaigns.revenue.read'] },
        { oauth2: ['marketing.campaigns.revenue.lite.read'] },
        { oauth2: ['marketing.campaigns.revenue.full.read'] },
      ],
    },
  })
  .post('/marketing/campaigns/2026-09/:campaignGuid/spend', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.postMarketingCampaigns202609CampaignGuidSpendParams,
    body: 'PublicSpendItemInput',
    response: { 201: 'PublicSpendItem', default: t.Void() },
    detail: {
      tags: ['Spend'],
      summary: 'Create spend item',
      description:
        'Create a new campaign spend item for a specified campaign. This endpoint allows you to add financial details related to campaign expenditures, which can help in tracking and managing marketing budgets effectively.',
      operationId: 'post-/marketing/campaigns/2026-09/{campaignGuid}/spend',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .get('/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.getMarketingCampaigns202609CampaignGuidSpendSpendIdParams,
    response: { 200: 'PublicSpendItem', default: t.Void() },
    detail: {
      tags: ['Spend'],
      summary: 'Retrieve spend Item',
      description:
        'Retrieve a specific campaign spend item using its unique spendId. This endpoint allows you to access detailed information about a particular spend item associated with a campaign, which can be useful for tracking and managing campaign expenses.',
      operationId: 'get-/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
      security: [{ oauth2: ['marketing.campaigns.read'] }],
    },
  })
  .put('/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.putMarketingCampaigns202609CampaignGuidSpendSpendIdParams,
    body: 'PublicSpendItemInput',
    response: { 200: 'PublicSpendItem', default: t.Void() },
    detail: {
      tags: ['Spend'],
      summary: 'Update spend item',
      description:
        'Update a specific campaign spend item by its unique spendId. This operation allows you to modify the details of an existing spend item associated with a campaign, such as its amount or description.',
      operationId: 'put-/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
  .delete('/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MarketingModel.deleteMarketingCampaigns202609CampaignGuidSpendSpendIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Spend'],
      summary: 'Delete spend item',
      description:
        'Delete a specific campaign spend item by its ID. This operation is useful for managing and cleaning up spend records associated with a particular marketing campaign.',
      operationId: 'delete-/marketing/campaigns/2026-09/{campaignGuid}/spend/{spendId}',
      security: [{ oauth2: ['marketing.campaigns.write'] }],
    },
  })
