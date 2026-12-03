import { Elysia } from 'elysia'
import {
  GoogleApiHttpBodySchema,
  GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema,
  GoogleCloudDiscoveryengineV1betaCompletionInfoSchema,
  GoogleCloudDiscoveryengineV1betaCustomAttributeSchema,
  GoogleCloudDiscoveryengineV1betaDocumentSchema,
  GoogleCloudDiscoveryengineV1betaDocumentInfoSchema,
  GoogleCloudDiscoveryengineV1betaGcsSourceSchema,
  GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema,
  GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema,
  GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema,
  GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema,
  GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema,
  GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema,
  GoogleCloudDiscoveryengineV1betaMediaInfoSchema,
  GoogleCloudDiscoveryengineV1betaPageInfoSchema,
  GoogleCloudDiscoveryengineV1betaPanelInfoSchema,
  GoogleCloudDiscoveryengineV1betaSearchInfoSchema,
  GoogleCloudDiscoveryengineV1betaTransactionInfoSchema,
  GoogleCloudDiscoveryengineV1betaUserEventSchema,
  GoogleCloudDiscoveryengineV1betaUserInfoSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
  GoogleTypeDateSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    GoogleApiHttpBody: GoogleApiHttpBodySchema,
    GoogleCloudDiscoveryengineV1betaBigQuerySource:
      GoogleCloudDiscoveryengineV1betaBigQuerySourceSchema,
    GoogleCloudDiscoveryengineV1betaCompletionInfo:
      GoogleCloudDiscoveryengineV1betaCompletionInfoSchema,
    GoogleCloudDiscoveryengineV1betaCustomAttribute:
      GoogleCloudDiscoveryengineV1betaCustomAttributeSchema,
    GoogleCloudDiscoveryengineV1betaDocument: GoogleCloudDiscoveryengineV1betaDocumentSchema,
    GoogleCloudDiscoveryengineV1betaDocumentInfo:
      GoogleCloudDiscoveryengineV1betaDocumentInfoSchema,
    GoogleCloudDiscoveryengineV1betaGcsSource: GoogleCloudDiscoveryengineV1betaGcsSourceSchema,
    GoogleCloudDiscoveryengineV1betaImportDocumentsRequest:
      GoogleCloudDiscoveryengineV1betaImportDocumentsRequestSchema,
    GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSource:
      GoogleCloudDiscoveryengineV1betaImportDocumentsRequestInlineSourceSchema,
    GoogleCloudDiscoveryengineV1betaImportErrorConfig:
      GoogleCloudDiscoveryengineV1betaImportErrorConfigSchema,
    GoogleCloudDiscoveryengineV1betaImportUserEventsRequest:
      GoogleCloudDiscoveryengineV1betaImportUserEventsRequestSchema,
    GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSource:
      GoogleCloudDiscoveryengineV1betaImportUserEventsRequestInlineSourceSchema,
    GoogleCloudDiscoveryengineV1betaListDocumentsResponse:
      GoogleCloudDiscoveryengineV1betaListDocumentsResponseSchema,
    GoogleCloudDiscoveryengineV1betaMediaInfo: GoogleCloudDiscoveryengineV1betaMediaInfoSchema,
    GoogleCloudDiscoveryengineV1betaPageInfo: GoogleCloudDiscoveryengineV1betaPageInfoSchema,
    GoogleCloudDiscoveryengineV1betaPanelInfo: GoogleCloudDiscoveryengineV1betaPanelInfoSchema,
    GoogleCloudDiscoveryengineV1betaSearchInfo: GoogleCloudDiscoveryengineV1betaSearchInfoSchema,
    GoogleCloudDiscoveryengineV1betaTransactionInfo:
      GoogleCloudDiscoveryengineV1betaTransactionInfoSchema,
    GoogleCloudDiscoveryengineV1betaUserEvent: GoogleCloudDiscoveryengineV1betaUserEventSchema,
    GoogleCloudDiscoveryengineV1betaUserInfo: GoogleCloudDiscoveryengineV1betaUserInfoSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    GoogleTypeDate: GoogleTypeDateSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsOperationsGetParams,
    query: V1betaModel.discoveryengineProjectsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'discoveryengine.projects.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsDeleteParams,
    query: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a Document.',
      operationId: 'discoveryengine.projects.locations.dataStores.branches.documents.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsPatchParams,
    query: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsPatchQuery,
    body: 'GoogleCloudDiscoveryengineV1betaDocument',
    response: { 200: 'GoogleCloudDiscoveryengineV1betaDocument' },
    detail: {
      tags: ['projects'],
      description: 'Updates a Document.',
      operationId: 'discoveryengine.projects.locations.dataStores.branches.documents.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsOperationsListParams,
    query: V1betaModel.discoveryengineProjectsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'discoveryengine.projects.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsListParams,
    query: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsListQuery,
    response: { 200: 'GoogleCloudDiscoveryengineV1betaListDocumentsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Gets a list of Documents.',
      operationId: 'discoveryengine.projects.locations.dataStores.branches.documents.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/documents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsCreateParams,
    query: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsCreateQuery,
    body: 'GoogleCloudDiscoveryengineV1betaDocument',
    response: { 200: 'GoogleCloudDiscoveryengineV1betaDocument' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Document.',
      operationId: 'discoveryengine.projects.locations.dataStores.branches.documents.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/documents:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsImportParams,
    query: V1betaModel.discoveryengineProjectsLocationsDataStoresBranchesDocumentsImportQuery,
    body: 'GoogleCloudDiscoveryengineV1betaImportDocumentsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Bulk import of multiple Documents. Request processing may be synchronous. Non-existing items will be created. Note: It is possible for a subset of the Documents to be successfully updated.',
      operationId: 'discoveryengine.projects.locations.dataStores.branches.documents.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/userEvents:collect', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsLocationsDataStoresUserEventsCollectParams,
    query: V1betaModel.discoveryengineProjectsLocationsDataStoresUserEventsCollectQuery,
    response: { 200: 'GoogleApiHttpBody' },
    detail: {
      tags: ['projects'],
      description:
        'Writes a single user event from the browser. This uses a GET request to due to browser restriction of POST-ing to a 3rd party domain. This method is used only by the Discovery Engine API JavaScript pixel and Google Tag Manager. Users should not call this method directly.',
      operationId: 'discoveryengine.projects.locations.dataStores.userEvents.collect',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/userEvents:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsLocationsDataStoresUserEventsImportParams,
    query: V1betaModel.discoveryengineProjectsLocationsDataStoresUserEventsImportQuery,
    body: 'GoogleCloudDiscoveryengineV1betaImportUserEventsRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Bulk import of User events. Request processing might be synchronous. Events that already exist are skipped. Use this method for backfilling historical user events. Operation.response is of type ImportResponse. Note that it is possible for a subset of the items to be successfully inserted. Operation.metadata is of type ImportMetadata.',
      operationId: 'discoveryengine.projects.locations.dataStores.userEvents.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/userEvents:write', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.discoveryengineProjectsLocationsDataStoresUserEventsWriteParams,
    query: V1betaModel.discoveryengineProjectsLocationsDataStoresUserEventsWriteQuery,
    body: 'GoogleCloudDiscoveryengineV1betaUserEvent',
    response: { 200: 'GoogleCloudDiscoveryengineV1betaUserEvent' },
    detail: {
      tags: ['projects'],
      description: 'Writes a single user event.',
      operationId: 'discoveryengine.projects.locations.dataStores.userEvents.write',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
