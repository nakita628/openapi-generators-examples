import { Elysia } from 'elysia'
import {
  GoogleApiHttpBodySchema,
  GoogleCloudRetailV2alphaAudienceSchema,
  GoogleCloudRetailV2alphaBigQuerySourceSchema,
  GoogleCloudRetailV2alphaCatalogSchema,
  GoogleCloudRetailV2alphaColorInfoSchema,
  GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
  GoogleCloudRetailV2alphaCompletionDetailSchema,
  GoogleCloudRetailV2alphaConditionSchema,
  GoogleCloudRetailV2alphaConditionQueryTermSchema,
  GoogleCloudRetailV2alphaConditionTimeRangeSchema,
  GoogleCloudRetailV2alphaControlSchema,
  GoogleCloudRetailV2alphaCustomAttributeSchema,
  GoogleCloudRetailV2alphaFulfillmentInfoSchema,
  GoogleCloudRetailV2alphaGcsSourceSchema,
  GoogleCloudRetailV2alphaImageSchema,
  GoogleCloudRetailV2alphaImportCompletionDataRequestSchema,
  GoogleCloudRetailV2alphaImportErrorsConfigSchema,
  GoogleCloudRetailV2alphaImportProductsRequestSchema,
  GoogleCloudRetailV2alphaImportUserEventsRequestSchema,
  GoogleCloudRetailV2alphaIntervalSchema,
  GoogleCloudRetailV2alphaListCatalogsResponseSchema,
  GoogleCloudRetailV2alphaListControlsResponseSchema,
  GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema,
  GoogleCloudRetailV2alphaListModelsResponseSchema,
  GoogleCloudRetailV2alphaListProductsResponseSchema,
  GoogleCloudRetailV2alphaListServingConfigsResponseSchema,
  GoogleCloudRetailV2alphaLocalInventorySchema,
  GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema,
  GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema,
  GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema,
  GoogleCloudRetailV2alphaMerchantCenterLinkSchema,
  GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema,
  GoogleCloudRetailV2alphaModelSchema,
  GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema,
  GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema,
  GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema,
  GoogleCloudRetailV2alphaModelServingConfigListSchema,
  GoogleCloudRetailV2alphaPriceInfoSchema,
  GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema,
  GoogleCloudRetailV2alphaProductSchema,
  GoogleCloudRetailV2alphaProductDetailSchema,
  GoogleCloudRetailV2alphaProductInlineSourceSchema,
  GoogleCloudRetailV2alphaProductInputConfigSchema,
  GoogleCloudRetailV2alphaProductLevelConfigSchema,
  GoogleCloudRetailV2alphaPromotionSchema,
  GoogleCloudRetailV2alphaPurchaseTransactionSchema,
  GoogleCloudRetailV2alphaPurgeProductsRequestSchema,
  GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema,
  GoogleCloudRetailV2alphaRatingSchema,
  GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema,
  GoogleCloudRetailV2alphaRuleSchema,
  GoogleCloudRetailV2alphaRuleBoostActionSchema,
  GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema,
  GoogleCloudRetailV2alphaRuleFilterActionSchema,
  GoogleCloudRetailV2alphaRuleIgnoreActionSchema,
  GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema,
  GoogleCloudRetailV2alphaRuleRedirectActionSchema,
  GoogleCloudRetailV2alphaRuleReplacementActionSchema,
  GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema,
  GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema,
  GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema,
  GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema,
  GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
  GoogleCloudRetailV2alphaServingConfigSchema,
  GoogleCloudRetailV2alphaUserEventSchema,
  GoogleCloudRetailV2alphaUserEventInlineSourceSchema,
  GoogleCloudRetailV2alphaUserEventInputConfigSchema,
  GoogleCloudRetailV2alphaUserInfoSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
  GoogleTypeDateSchema,
} from '../../components/schemas'
import { V2alphaModel } from './model'

export const v2alpha = new Elysia()
  .model({
    GoogleApiHttpBody: GoogleApiHttpBodySchema,
    GoogleCloudRetailV2alphaAudience: GoogleCloudRetailV2alphaAudienceSchema,
    GoogleCloudRetailV2alphaBigQuerySource: GoogleCloudRetailV2alphaBigQuerySourceSchema,
    GoogleCloudRetailV2alphaCatalog: GoogleCloudRetailV2alphaCatalogSchema,
    GoogleCloudRetailV2alphaColorInfo: GoogleCloudRetailV2alphaColorInfoSchema,
    GoogleCloudRetailV2alphaCompletionDataInputConfig:
      GoogleCloudRetailV2alphaCompletionDataInputConfigSchema,
    GoogleCloudRetailV2alphaCompletionDetail: GoogleCloudRetailV2alphaCompletionDetailSchema,
    GoogleCloudRetailV2alphaCondition: GoogleCloudRetailV2alphaConditionSchema,
    GoogleCloudRetailV2alphaConditionQueryTerm: GoogleCloudRetailV2alphaConditionQueryTermSchema,
    GoogleCloudRetailV2alphaConditionTimeRange: GoogleCloudRetailV2alphaConditionTimeRangeSchema,
    GoogleCloudRetailV2alphaControl: GoogleCloudRetailV2alphaControlSchema,
    GoogleCloudRetailV2alphaCustomAttribute: GoogleCloudRetailV2alphaCustomAttributeSchema,
    GoogleCloudRetailV2alphaFulfillmentInfo: GoogleCloudRetailV2alphaFulfillmentInfoSchema,
    GoogleCloudRetailV2alphaGcsSource: GoogleCloudRetailV2alphaGcsSourceSchema,
    GoogleCloudRetailV2alphaImage: GoogleCloudRetailV2alphaImageSchema,
    GoogleCloudRetailV2alphaImportCompletionDataRequest:
      GoogleCloudRetailV2alphaImportCompletionDataRequestSchema,
    GoogleCloudRetailV2alphaImportErrorsConfig: GoogleCloudRetailV2alphaImportErrorsConfigSchema,
    GoogleCloudRetailV2alphaImportProductsRequest:
      GoogleCloudRetailV2alphaImportProductsRequestSchema,
    GoogleCloudRetailV2alphaImportUserEventsRequest:
      GoogleCloudRetailV2alphaImportUserEventsRequestSchema,
    GoogleCloudRetailV2alphaInterval: GoogleCloudRetailV2alphaIntervalSchema,
    GoogleCloudRetailV2alphaListCatalogsResponse:
      GoogleCloudRetailV2alphaListCatalogsResponseSchema,
    GoogleCloudRetailV2alphaListControlsResponse:
      GoogleCloudRetailV2alphaListControlsResponseSchema,
    GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponse:
      GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponseSchema,
    GoogleCloudRetailV2alphaListModelsResponse: GoogleCloudRetailV2alphaListModelsResponseSchema,
    GoogleCloudRetailV2alphaListProductsResponse:
      GoogleCloudRetailV2alphaListProductsResponseSchema,
    GoogleCloudRetailV2alphaListServingConfigsResponse:
      GoogleCloudRetailV2alphaListServingConfigsResponseSchema,
    GoogleCloudRetailV2alphaLocalInventory: GoogleCloudRetailV2alphaLocalInventorySchema,
    GoogleCloudRetailV2alphaMerchantCenterAccountLink:
      GoogleCloudRetailV2alphaMerchantCenterAccountLinkSchema,
    GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilter:
      GoogleCloudRetailV2alphaMerchantCenterAccountLinkMerchantCenterFeedFilterSchema,
    GoogleCloudRetailV2alphaMerchantCenterFeedFilter:
      GoogleCloudRetailV2alphaMerchantCenterFeedFilterSchema,
    GoogleCloudRetailV2alphaMerchantCenterLink: GoogleCloudRetailV2alphaMerchantCenterLinkSchema,
    GoogleCloudRetailV2alphaMerchantCenterLinkingConfig:
      GoogleCloudRetailV2alphaMerchantCenterLinkingConfigSchema,
    GoogleCloudRetailV2alphaModel: GoogleCloudRetailV2alphaModelSchema,
    GoogleCloudRetailV2alphaModelPageOptimizationConfig:
      GoogleCloudRetailV2alphaModelPageOptimizationConfigSchema,
    GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidate:
      GoogleCloudRetailV2alphaModelPageOptimizationConfigCandidateSchema,
    GoogleCloudRetailV2alphaModelPageOptimizationConfigPanel:
      GoogleCloudRetailV2alphaModelPageOptimizationConfigPanelSchema,
    GoogleCloudRetailV2alphaModelServingConfigList:
      GoogleCloudRetailV2alphaModelServingConfigListSchema,
    GoogleCloudRetailV2alphaPriceInfo: GoogleCloudRetailV2alphaPriceInfoSchema,
    GoogleCloudRetailV2alphaPriceInfoPriceRange: GoogleCloudRetailV2alphaPriceInfoPriceRangeSchema,
    GoogleCloudRetailV2alphaProduct: GoogleCloudRetailV2alphaProductSchema,
    GoogleCloudRetailV2alphaProductDetail: GoogleCloudRetailV2alphaProductDetailSchema,
    GoogleCloudRetailV2alphaProductInlineSource: GoogleCloudRetailV2alphaProductInlineSourceSchema,
    GoogleCloudRetailV2alphaProductInputConfig: GoogleCloudRetailV2alphaProductInputConfigSchema,
    GoogleCloudRetailV2alphaProductLevelConfig: GoogleCloudRetailV2alphaProductLevelConfigSchema,
    GoogleCloudRetailV2alphaPromotion: GoogleCloudRetailV2alphaPromotionSchema,
    GoogleCloudRetailV2alphaPurchaseTransaction: GoogleCloudRetailV2alphaPurchaseTransactionSchema,
    GoogleCloudRetailV2alphaPurgeProductsRequest:
      GoogleCloudRetailV2alphaPurgeProductsRequestSchema,
    GoogleCloudRetailV2alphaPurgeUserEventsRequest:
      GoogleCloudRetailV2alphaPurgeUserEventsRequestSchema,
    GoogleCloudRetailV2alphaRating: GoogleCloudRetailV2alphaRatingSchema,
    GoogleCloudRetailV2alphaRejoinUserEventsRequest:
      GoogleCloudRetailV2alphaRejoinUserEventsRequestSchema,
    GoogleCloudRetailV2alphaRule: GoogleCloudRetailV2alphaRuleSchema,
    GoogleCloudRetailV2alphaRuleBoostAction: GoogleCloudRetailV2alphaRuleBoostActionSchema,
    GoogleCloudRetailV2alphaRuleDoNotAssociateAction:
      GoogleCloudRetailV2alphaRuleDoNotAssociateActionSchema,
    GoogleCloudRetailV2alphaRuleFilterAction: GoogleCloudRetailV2alphaRuleFilterActionSchema,
    GoogleCloudRetailV2alphaRuleIgnoreAction: GoogleCloudRetailV2alphaRuleIgnoreActionSchema,
    GoogleCloudRetailV2alphaRuleOnewaySynonymsAction:
      GoogleCloudRetailV2alphaRuleOnewaySynonymsActionSchema,
    GoogleCloudRetailV2alphaRuleRedirectAction: GoogleCloudRetailV2alphaRuleRedirectActionSchema,
    GoogleCloudRetailV2alphaRuleReplacementAction:
      GoogleCloudRetailV2alphaRuleReplacementActionSchema,
    GoogleCloudRetailV2alphaRuleTwowaySynonymsAction:
      GoogleCloudRetailV2alphaRuleTwowaySynonymsActionSchema,
    GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpec:
      GoogleCloudRetailV2alphaSearchRequestDynamicFacetSpecSchema,
    GoogleCloudRetailV2alphaSearchRequestFacetSpec:
      GoogleCloudRetailV2alphaSearchRequestFacetSpecSchema,
    GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKey:
      GoogleCloudRetailV2alphaSearchRequestFacetSpecFacetKeySchema,
    GoogleCloudRetailV2alphaSearchRequestPersonalizationSpec:
      GoogleCloudRetailV2alphaSearchRequestPersonalizationSpecSchema,
    GoogleCloudRetailV2alphaServingConfig: GoogleCloudRetailV2alphaServingConfigSchema,
    GoogleCloudRetailV2alphaUserEvent: GoogleCloudRetailV2alphaUserEventSchema,
    GoogleCloudRetailV2alphaUserEventInlineSource:
      GoogleCloudRetailV2alphaUserEventInlineSourceSchema,
    GoogleCloudRetailV2alphaUserEventInputConfig:
      GoogleCloudRetailV2alphaUserEventInputConfigSchema,
    GoogleCloudRetailV2alphaUserInfo: GoogleCloudRetailV2alphaUserInfoSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    GoogleTypeDate: GoogleTypeDateSchema,
  })
  .get('/v2alpha/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsOperationsGetParams,
    query: V2alphaModel.retailProjectsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'retail.projects.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V2alphaModel.retailProjectsLocationsCatalogsMerchantCenterAccountLinksCreateMerchantCenterAccountLinkParams,
    query:
      V2alphaModel.retailProjectsLocationsCatalogsMerchantCenterAccountLinksCreateMerchantCenterAccountLinkQuery,
    body: 'GoogleCloudRetailV2alphaMerchantCenterAccountLink',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a MerchantCenterAccountLink. MerchantCenterAccountLink cannot be set to a different oneof field, if so an INVALID_ARGUMENT is returned.',
      operationId:
        'retail.projects.locations.catalogs.merchantCenterAccountLinks.createMerchantCenterAccountLink',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2alpha/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsServingConfigsDeleteParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsServingConfigsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a ServingConfig. Returns a NotFound error if the ServingConfig does not exist.',
      operationId: 'retail.projects.locations.catalogs.servingConfigs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2alpha/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsServingConfigsPatchParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsServingConfigsPatchQuery,
    body: 'GoogleCloudRetailV2alphaServingConfig',
    response: { 200: 'GoogleCloudRetailV2alphaServingConfig' },
    detail: {
      tags: ['projects'],
      description: 'Updates a ServingConfig.',
      operationId: 'retail.projects.locations.catalogs.servingConfigs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2alpha/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsOperationsListParams,
    query: V2alphaModel.retailProjectsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'retail.projects.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2alpha/:parent/catalogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsListParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsListQuery,
    response: { 200: 'GoogleCloudRetailV2alphaListCatalogsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all the Catalogs associated with the project.',
      operationId: 'retail.projects.locations.catalogs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/completionData:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsCompletionDataImportParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsCompletionDataImportQuery,
    body: 'GoogleCloudRetailV2alphaImportCompletionDataRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Bulk import of processed completion dataset. Request processing is asynchronous. Partial updating is not supported. The operation is successfully finished only after the imported suggestions are indexed successfully and ready for serving. The process takes hours. This feature is only available for users who have Retail Search enabled. Enable Retail Search on Cloud Console before using this feature.',
      operationId: 'retail.projects.locations.catalogs.completionData.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2alpha/:parent/controls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsControlsListParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsControlsListQuery,
    response: { 200: 'GoogleCloudRetailV2alphaListControlsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all Controls by their parent Catalog.',
      operationId: 'retail.projects.locations.catalogs.controls.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/controls', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsControlsCreateParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsControlsCreateQuery,
    body: 'GoogleCloudRetailV2alphaControl',
    response: { 200: 'GoogleCloudRetailV2alphaControl' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a Control. If the Control to create already exists, an ALREADY_EXISTS error is returned.',
      operationId: 'retail.projects.locations.catalogs.controls.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2alpha/:parent/merchantCenterAccountLinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsMerchantCenterAccountLinksListParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsMerchantCenterAccountLinksListQuery,
    response: { 200: 'GoogleCloudRetailV2alphaListMerchantCenterAccountLinksResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all MerchantCenterAccountLinks under the specified parent Catalog.',
      operationId: 'retail.projects.locations.catalogs.merchantCenterAccountLinks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2alpha/:parent/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsModelsListParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsModelsListQuery,
    response: { 200: 'GoogleCloudRetailV2alphaListModelsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all the models linked to this event store.',
      operationId: 'retail.projects.locations.catalogs.models.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/models', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsModelsCreateParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsModelsCreateQuery,
    body: 'GoogleCloudRetailV2alphaModel',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new model.',
      operationId: 'retail.projects.locations.catalogs.models.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2alpha/:parent/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsBranchesProductsListParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsBranchesProductsListQuery,
    response: { 200: 'GoogleCloudRetailV2alphaListProductsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Gets a list of Products.',
      operationId: 'retail.projects.locations.catalogs.branches.products.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/products', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsBranchesProductsCreateParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsBranchesProductsCreateQuery,
    body: 'GoogleCloudRetailV2alphaProduct',
    response: { 200: 'GoogleCloudRetailV2alphaProduct' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Product.',
      operationId: 'retail.projects.locations.catalogs.branches.products.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/products:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsBranchesProductsImportParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsBranchesProductsImportQuery,
    body: 'GoogleCloudRetailV2alphaImportProductsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Bulk import of multiple Products. Request processing may be synchronous. Non-existing items are created. Note that it is possible for a subset of the Products to be successfully updated.',
      operationId: 'retail.projects.locations.catalogs.branches.products.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/products:purge', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsBranchesProductsPurgeParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsBranchesProductsPurgeQuery,
    body: 'GoogleCloudRetailV2alphaPurgeProductsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Permanently deletes all selected Products under a branch. This process is asynchronous. If the request is valid, the removal will be enqueued and processed offline. Depending on the number of Products, this operation could take hours to complete. Before the operation completes, some Products may still be returned by ProductService.GetProduct or ProductService.ListProducts. Depending on the number of Products, this operation could take hours to complete. To get a sample of Products that would be deleted, set PurgeProductsRequest.force to false.',
      operationId: 'retail.projects.locations.catalogs.branches.products.purge',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2alpha/:parent/servingConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsServingConfigsListParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsServingConfigsListQuery,
    response: { 200: 'GoogleCloudRetailV2alphaListServingConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all ServingConfigs linked to this catalog.',
      operationId: 'retail.projects.locations.catalogs.servingConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/servingConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsServingConfigsCreateParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsServingConfigsCreateQuery,
    body: 'GoogleCloudRetailV2alphaServingConfig',
    response: { 200: 'GoogleCloudRetailV2alphaServingConfig' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a ServingConfig. A maximum of 100 ServingConfigs are allowed in a Catalog, otherwise a FAILED_PRECONDITION error is returned.',
      operationId: 'retail.projects.locations.catalogs.servingConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2alpha/:parent/userEvents:collect', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsUserEventsCollectParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsUserEventsCollectQuery,
    response: { 200: 'GoogleApiHttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Writes a single user event from the browser. This uses a GET request to due to browser restriction of POST-ing to a 3rd party domain. This method is used only by the Retail API JavaScript pixel and Google Tag Manager. Users should not call this method directly.',
      operationId: 'retail.projects.locations.catalogs.userEvents.collect',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/userEvents:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsUserEventsImportParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsUserEventsImportQuery,
    body: 'GoogleCloudRetailV2alphaImportUserEventsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Bulk import of User events. Request processing might be synchronous. Events that already exist are skipped. Use this method for backfilling historical user events. `Operation.response` is of type `ImportResponse`. Note that it is possible for a subset of the items to be successfully inserted. `Operation.metadata` is of type `ImportMetadata`.',
      operationId: 'retail.projects.locations.catalogs.userEvents.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/userEvents:purge', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsUserEventsPurgeParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsUserEventsPurgeQuery,
    body: 'GoogleCloudRetailV2alphaPurgeUserEventsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes permanently all user events specified by the filter provided. Depending on the number of events specified by the filter, this operation could take hours or days to complete. To test a filter, use the list command first.',
      operationId: 'retail.projects.locations.catalogs.userEvents.purge',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/userEvents:rejoin', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsUserEventsRejoinParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsUserEventsRejoinQuery,
    body: 'GoogleCloudRetailV2alphaRejoinUserEventsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Starts a user-event rejoin operation with latest product catalog. Events are not annotated with detailed product information for products that are missing from the catalog when the user event is ingested. These events are stored as unjoined events with limited usage on training and serving. You can use this method to start a join operation on specified events with the latest version of product catalog. You can also use this method to correct events joined with the wrong product catalog. A rejoin operation can take hours or days to complete.',
      operationId: 'retail.projects.locations.catalogs.userEvents.rejoin',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2alpha/:parent/userEvents:write', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2alphaModel.retailProjectsLocationsCatalogsUserEventsWriteParams,
    query: V2alphaModel.retailProjectsLocationsCatalogsUserEventsWriteQuery,
    body: 'GoogleCloudRetailV2alphaUserEvent',
    response: { 200: 'GoogleCloudRetailV2alphaUserEvent' },
    detail: {
      tags: ['projects'],
      description: 'Writes a single user event.',
      operationId: 'retail.projects.locations.catalogs.userEvents.write',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
