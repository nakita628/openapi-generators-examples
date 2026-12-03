import { Elysia } from 'elysia'
import {
  GoogleApiHttpBodySchema,
  GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema,
  GoogleCloudRecommendationengineV1beta1CatalogSchema,
  GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema,
  GoogleCloudRecommendationengineV1beta1CatalogItemSchema,
  GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema,
  GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema,
  GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema,
  GoogleCloudRecommendationengineV1beta1EventDetailSchema,
  GoogleCloudRecommendationengineV1beta1FeatureMapSchema,
  GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema,
  GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema,
  GoogleCloudRecommendationengineV1beta1GcsSourceSchema,
  GoogleCloudRecommendationengineV1beta1ImageSchema,
  GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema,
  GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema,
  GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema,
  GoogleCloudRecommendationengineV1beta1InputConfigSchema,
  GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema,
  GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema,
  GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema,
  GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema,
  GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema,
  GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema,
  GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema,
  GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema,
  GoogleCloudRecommendationengineV1beta1ProductDetailSchema,
  GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema,
  GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema,
  GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema,
  GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema,
  GoogleCloudRecommendationengineV1beta1UserEventSchema,
  GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema,
  GoogleCloudRecommendationengineV1beta1UserInfoSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GoogleApiHttpBody: GoogleApiHttpBodySchema,
    GoogleCloudRecommendationengineV1beta1BigQuerySource:
      GoogleCloudRecommendationengineV1beta1BigQuerySourceSchema,
    GoogleCloudRecommendationengineV1beta1Catalog:
      GoogleCloudRecommendationengineV1beta1CatalogSchema,
    GoogleCloudRecommendationengineV1beta1CatalogInlineSource:
      GoogleCloudRecommendationengineV1beta1CatalogInlineSourceSchema,
    GoogleCloudRecommendationengineV1beta1CatalogItem:
      GoogleCloudRecommendationengineV1beta1CatalogItemSchema,
    GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchy:
      GoogleCloudRecommendationengineV1beta1CatalogItemCategoryHierarchySchema,
    GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfig:
      GoogleCloudRecommendationengineV1beta1CatalogItemLevelConfigSchema,
    GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequest:
      GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequestSchema,
    GoogleCloudRecommendationengineV1beta1EventDetail:
      GoogleCloudRecommendationengineV1beta1EventDetailSchema,
    GoogleCloudRecommendationengineV1beta1FeatureMap:
      GoogleCloudRecommendationengineV1beta1FeatureMapSchema,
    GoogleCloudRecommendationengineV1beta1FeatureMapFloatList:
      GoogleCloudRecommendationengineV1beta1FeatureMapFloatListSchema,
    GoogleCloudRecommendationengineV1beta1FeatureMapStringList:
      GoogleCloudRecommendationengineV1beta1FeatureMapStringListSchema,
    GoogleCloudRecommendationengineV1beta1GcsSource:
      GoogleCloudRecommendationengineV1beta1GcsSourceSchema,
    GoogleCloudRecommendationengineV1beta1Image: GoogleCloudRecommendationengineV1beta1ImageSchema,
    GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequest:
      GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequestSchema,
    GoogleCloudRecommendationengineV1beta1ImportErrorsConfig:
      GoogleCloudRecommendationengineV1beta1ImportErrorsConfigSchema,
    GoogleCloudRecommendationengineV1beta1ImportUserEventsRequest:
      GoogleCloudRecommendationengineV1beta1ImportUserEventsRequestSchema,
    GoogleCloudRecommendationengineV1beta1InputConfig:
      GoogleCloudRecommendationengineV1beta1InputConfigSchema,
    GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponse:
      GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponseSchema,
    GoogleCloudRecommendationengineV1beta1ListCatalogsResponse:
      GoogleCloudRecommendationengineV1beta1ListCatalogsResponseSchema,
    GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponse:
      GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponseSchema,
    GoogleCloudRecommendationengineV1beta1ListUserEventsResponse:
      GoogleCloudRecommendationengineV1beta1ListUserEventsResponseSchema,
    GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistration:
      GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistrationSchema,
    GoogleCloudRecommendationengineV1beta1ProductCatalogItem:
      GoogleCloudRecommendationengineV1beta1ProductCatalogItemSchema,
    GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPrice:
      GoogleCloudRecommendationengineV1beta1ProductCatalogItemExactPriceSchema,
    GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRange:
      GoogleCloudRecommendationengineV1beta1ProductCatalogItemPriceRangeSchema,
    GoogleCloudRecommendationengineV1beta1ProductDetail:
      GoogleCloudRecommendationengineV1beta1ProductDetailSchema,
    GoogleCloudRecommendationengineV1beta1ProductEventDetail:
      GoogleCloudRecommendationengineV1beta1ProductEventDetailSchema,
    GoogleCloudRecommendationengineV1beta1PurchaseTransaction:
      GoogleCloudRecommendationengineV1beta1PurchaseTransactionSchema,
    GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequest:
      GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequestSchema,
    GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequest:
      GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequestSchema,
    GoogleCloudRecommendationengineV1beta1UserEvent:
      GoogleCloudRecommendationengineV1beta1UserEventSchema,
    GoogleCloudRecommendationengineV1beta1UserEventInlineSource:
      GoogleCloudRecommendationengineV1beta1UserEventInlineSourceSchema,
    GoogleCloudRecommendationengineV1beta1UserInfo:
      GoogleCloudRecommendationengineV1beta1UserInfoSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommendationengineProjectsLocationsCatalogsOperationsGetParams,
    query: V1beta1Model.recommendationengineProjectsLocationsCatalogsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'recommendationengine.projects.locations.catalogs.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresPredictionApiKeyRegistrationsDeleteParams,
    query:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresPredictionApiKeyRegistrationsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Unregister an apiKey from using for predict method.',
      operationId:
        'recommendationengine.projects.locations.catalogs.eventStores.predictionApiKeyRegistrations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommendationengineProjectsLocationsCatalogsCatalogItemsPatchParams,
    query: V1beta1Model.recommendationengineProjectsLocationsCatalogsCatalogItemsPatchQuery,
    body: 'GoogleCloudRecommendationengineV1beta1CatalogItem',
    response: { 200: 'GoogleCloudRecommendationengineV1beta1CatalogItem' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a catalog item. Partial updating is supported. Non-existing items will be created.',
      operationId: 'recommendationengine.projects.locations.catalogs.catalogItems.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommendationengineProjectsLocationsCatalogsOperationsListParams,
    query: V1beta1Model.recommendationengineProjectsLocationsCatalogsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'recommendationengine.projects.locations.catalogs.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/catalogItems', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommendationengineProjectsLocationsCatalogsCatalogItemsListParams,
    query: V1beta1Model.recommendationengineProjectsLocationsCatalogsCatalogItemsListQuery,
    response: { 200: 'GoogleCloudRecommendationengineV1beta1ListCatalogItemsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Gets a list of catalog items.',
      operationId: 'recommendationengine.projects.locations.catalogs.catalogItems.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/catalogItems', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommendationengineProjectsLocationsCatalogsCatalogItemsCreateParams,
    query: V1beta1Model.recommendationengineProjectsLocationsCatalogsCatalogItemsCreateQuery,
    body: 'GoogleCloudRecommendationengineV1beta1CatalogItem',
    response: { 200: 'GoogleCloudRecommendationengineV1beta1CatalogItem' },
    detail: {
      tags: ['projects'],
      description: 'Creates a catalog item.',
      operationId: 'recommendationengine.projects.locations.catalogs.catalogItems.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/catalogItems:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommendationengineProjectsLocationsCatalogsCatalogItemsImportParams,
    query: V1beta1Model.recommendationengineProjectsLocationsCatalogsCatalogItemsImportQuery,
    body: 'GoogleCloudRecommendationengineV1beta1ImportCatalogItemsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Bulk import of multiple catalog items. Request processing may be synchronous. No partial updating supported. Non-existing items will be created. Operation.response is of type ImportResponse. Note that it is possible for a subset of the items to be successfully updated.',
      operationId: 'recommendationengine.projects.locations.catalogs.catalogItems.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/catalogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.recommendationengineProjectsLocationsCatalogsListParams,
    query: V1beta1Model.recommendationengineProjectsLocationsCatalogsListQuery,
    response: { 200: 'GoogleCloudRecommendationengineV1beta1ListCatalogsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all the catalog configurations associated with the project.',
      operationId: 'recommendationengine.projects.locations.catalogs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/predictionApiKeyRegistrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresPredictionApiKeyRegistrationsListParams,
    query:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresPredictionApiKeyRegistrationsListQuery,
    response: {
      200: 'GoogleCloudRecommendationengineV1beta1ListPredictionApiKeyRegistrationsResponse',
    },
    detail: {
      tags: ['projects'],
      description: 'List the registered apiKeys for use with predict method.',
      operationId:
        'recommendationengine.projects.locations.catalogs.eventStores.predictionApiKeyRegistrations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/predictionApiKeyRegistrations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresPredictionApiKeyRegistrationsCreateParams,
    query:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresPredictionApiKeyRegistrationsCreateQuery,
    body: 'GoogleCloudRecommendationengineV1beta1CreatePredictionApiKeyRegistrationRequest',
    response: { 200: 'GoogleCloudRecommendationengineV1beta1PredictionApiKeyRegistration' },
    detail: {
      tags: ['projects'],
      description: 'Register an API key for use with predict method.',
      operationId:
        'recommendationengine.projects.locations.catalogs.eventStores.predictionApiKeyRegistrations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/userEvents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsListParams,
    query: V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsListQuery,
    response: { 200: 'GoogleCloudRecommendationengineV1beta1ListUserEventsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Gets a list of user events within a time range, with potential filtering. The method does not list unjoined user events. Unjoined user event definition: when a user event is ingested from Recommendations AI User Event APIs, the catalog item included in the user event is connected with the current catalog. If a catalog item of the ingested event is not in the current catalog, it could lead to degraded model quality. This is called an unjoined event.',
      operationId: 'recommendationengine.projects.locations.catalogs.eventStores.userEvents.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/userEvents:collect', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsCollectParams,
    query:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsCollectQuery,
    response: { 200: 'GoogleApiHttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Writes a single user event from the browser. This uses a GET request to due to browser restriction of POST-ing to a 3rd party domain. This method is used only by the Recommendations AI JavaScript pixel. Users should not call this method directly.',
      operationId:
        'recommendationengine.projects.locations.catalogs.eventStores.userEvents.collect',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/userEvents:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsImportParams,
    query:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsImportQuery,
    body: 'GoogleCloudRecommendationengineV1beta1ImportUserEventsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Bulk import of User events. Request processing might be synchronous. Events that already exist are skipped. Use this method for backfilling historical user events. Operation.response is of type ImportResponse. Note that it is possible for a subset of the items to be successfully inserted. Operation.metadata is of type ImportMetadata.',
      operationId: 'recommendationengine.projects.locations.catalogs.eventStores.userEvents.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/userEvents:purge', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsPurgeParams,
    query:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsPurgeQuery,
    body: 'GoogleCloudRecommendationengineV1beta1PurgeUserEventsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes permanently all user events specified by the filter provided. Depending on the number of events specified by the filter, this operation could take hours or days to complete. To test a filter, use the list command first.',
      operationId: 'recommendationengine.projects.locations.catalogs.eventStores.userEvents.purge',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/userEvents:rejoin', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsRejoinParams,
    query:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsRejoinQuery,
    body: 'GoogleCloudRecommendationengineV1beta1RejoinUserEventsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        "Triggers a user event rejoin operation with latest catalog data. Events will not be annotated with detailed catalog information if catalog item is missing at the time the user event is ingested, and these events are stored as unjoined events with a limited usage on training and serving. This API can be used to trigger a 'join' operation on specified events with latest version of catalog items. It can also be used to correct events joined with wrong catalog items.",
      operationId: 'recommendationengine.projects.locations.catalogs.eventStores.userEvents.rejoin',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/userEvents:write', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsWriteParams,
    query:
      V1beta1Model.recommendationengineProjectsLocationsCatalogsEventStoresUserEventsWriteQuery,
    body: 'GoogleCloudRecommendationengineV1beta1UserEvent',
    response: { 200: 'GoogleCloudRecommendationengineV1beta1UserEvent' },
    detail: {
      tags: ['projects'],
      description: 'Writes a single user event.',
      operationId: 'recommendationengine.projects.locations.catalogs.eventStores.userEvents.write',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
