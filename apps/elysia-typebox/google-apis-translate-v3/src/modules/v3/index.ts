import { Elysia } from 'elysia'
import {
  AdaptiveMtDatasetSchema,
  AdaptiveMtFileSchema,
  AdaptiveMtSentenceSchema,
  DatasetSchema,
  EmptySchema,
  ExampleSchema,
  GcsSourceSchema,
  GlossarySchema,
  GlossaryEntrySchema,
  GlossaryInputConfigSchema,
  GlossaryTermSchema,
  GlossaryTermsPairSchema,
  GlossaryTermsSetSchema,
  LanguageCodePairSchema,
  LanguageCodesSetSchema,
  ListAdaptiveMtDatasetsResponseSchema,
  ListAdaptiveMtFilesResponseSchema,
  ListAdaptiveMtSentencesResponseSchema,
  ListDatasetsResponseSchema,
  ListExamplesResponseSchema,
  ListGlossariesResponseSchema,
  ListGlossaryEntriesResponseSchema,
  ListLocationsResponseSchema,
  ListModelsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  ModelSchema,
  OperationSchema,
  StatusSchema,
  SupportedLanguageSchema,
  SupportedLanguagesSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    AdaptiveMtDataset: AdaptiveMtDatasetSchema,
    AdaptiveMtFile: AdaptiveMtFileSchema,
    AdaptiveMtSentence: AdaptiveMtSentenceSchema,
    Dataset: DatasetSchema,
    Empty: EmptySchema,
    Example: ExampleSchema,
    GcsSource: GcsSourceSchema,
    Glossary: GlossarySchema,
    GlossaryEntry: GlossaryEntrySchema,
    GlossaryInputConfig: GlossaryInputConfigSchema,
    GlossaryTerm: GlossaryTermSchema,
    GlossaryTermsPair: GlossaryTermsPairSchema,
    GlossaryTermsSet: GlossaryTermsSetSchema,
    LanguageCodePair: LanguageCodePairSchema,
    LanguageCodesSet: LanguageCodesSetSchema,
    ListAdaptiveMtDatasetsResponse: ListAdaptiveMtDatasetsResponseSchema,
    ListAdaptiveMtFilesResponse: ListAdaptiveMtFilesResponseSchema,
    ListAdaptiveMtSentencesResponse: ListAdaptiveMtSentencesResponseSchema,
    ListDatasetsResponse: ListDatasetsResponseSchema,
    ListExamplesResponse: ListExamplesResponseSchema,
    ListGlossariesResponse: ListGlossariesResponseSchema,
    ListGlossaryEntriesResponse: ListGlossaryEntriesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListModelsResponse: ListModelsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Model: ModelSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
    SupportedLanguage: SupportedLanguageSchema,
    SupportedLanguages: SupportedLanguagesSchema,
  })
  .get('/v3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsOperationsGetParams,
    query: V3Model.translateProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'translate.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .delete('/v3/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsOperationsDeleteParams,
    query: V3Model.translateProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'translate.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .patch('/v3/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsGlossariesGlossaryEntriesPatchParams,
    query: V3Model.translateProjectsLocationsGlossariesGlossaryEntriesPatchQuery,
    body: 'GlossaryEntry',
    response: { 200: 'GlossaryEntry' },
    detail: {
      tags: ['projects'],
      description: 'Updates a glossary entry.',
      operationId: 'translate.projects.locations.glossaries.glossaryEntries.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsListParams,
    query: V3Model.translateProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'translate.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsOperationsListParams,
    query: V3Model.translateProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'translate.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/adaptiveMtDatasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsAdaptiveMtDatasetsListParams,
    query: V3Model.translateProjectsLocationsAdaptiveMtDatasetsListQuery,
    response: { 200: 'ListAdaptiveMtDatasetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all Adaptive MT datasets for which the caller has read permission.',
      operationId: 'translate.projects.locations.adaptiveMtDatasets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .post('/v3/:parent/adaptiveMtDatasets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsAdaptiveMtDatasetsCreateParams,
    query: V3Model.translateProjectsLocationsAdaptiveMtDatasetsCreateQuery,
    body: 'AdaptiveMtDataset',
    response: { 200: 'AdaptiveMtDataset' },
    detail: {
      tags: ['projects'],
      description: 'Creates an Adaptive MT dataset.',
      operationId: 'translate.projects.locations.adaptiveMtDatasets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/adaptiveMtFiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsAdaptiveMtDatasetsAdaptiveMtFilesListParams,
    query: V3Model.translateProjectsLocationsAdaptiveMtDatasetsAdaptiveMtFilesListQuery,
    response: { 200: 'ListAdaptiveMtFilesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all AdaptiveMtFiles associated to an AdaptiveMtDataset.',
      operationId: 'translate.projects.locations.adaptiveMtDatasets.adaptiveMtFiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/adaptiveMtSentences', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsAdaptiveMtDatasetsAdaptiveMtSentencesListParams,
    query: V3Model.translateProjectsLocationsAdaptiveMtDatasetsAdaptiveMtSentencesListQuery,
    response: { 200: 'ListAdaptiveMtSentencesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all AdaptiveMtSentences under a given file/dataset.',
      operationId: 'translate.projects.locations.adaptiveMtDatasets.adaptiveMtSentences.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/datasets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsDatasetsListParams,
    query: V3Model.translateProjectsLocationsDatasetsListQuery,
    response: { 200: 'ListDatasetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists datasets.',
      operationId: 'translate.projects.locations.datasets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .post('/v3/:parent/datasets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsDatasetsCreateParams,
    query: V3Model.translateProjectsLocationsDatasetsCreateQuery,
    body: 'Dataset',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Dataset.',
      operationId: 'translate.projects.locations.datasets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/examples', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsDatasetsExamplesListParams,
    query: V3Model.translateProjectsLocationsDatasetsExamplesListQuery,
    response: { 200: 'ListExamplesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists sentence pairs in the dataset.',
      operationId: 'translate.projects.locations.datasets.examples.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/glossaries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsGlossariesListParams,
    query: V3Model.translateProjectsLocationsGlossariesListQuery,
    response: { 200: 'ListGlossariesResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists glossaries in a project. Returns NOT_FOUND, if the project doesn't exist.",
      operationId: 'translate.projects.locations.glossaries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .post('/v3/:parent/glossaries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsGlossariesCreateParams,
    query: V3Model.translateProjectsLocationsGlossariesCreateQuery,
    body: 'Glossary',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Creates a glossary and returns the long-running operation. Returns NOT_FOUND, if the project doesn't exist.",
      operationId: 'translate.projects.locations.glossaries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v3/:parent/glossaryEntries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsGlossariesGlossaryEntriesListParams,
    query: V3Model.translateProjectsLocationsGlossariesGlossaryEntriesListQuery,
    response: { 200: 'ListGlossaryEntriesResponse' },
    detail: {
      tags: ['projects'],
      description: 'List the entries for the glossary.',
      operationId: 'translate.projects.locations.glossaries.glossaryEntries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .post('/v3/:parent/glossaryEntries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsGlossariesGlossaryEntriesCreateParams,
    query: V3Model.translateProjectsLocationsGlossariesGlossaryEntriesCreateQuery,
    body: 'GlossaryEntry',
    response: { 200: 'GlossaryEntry' },
    detail: {
      tags: ['projects'],
      description: 'Creates a glossary entry.',
      operationId: 'translate.projects.locations.glossaries.glossaryEntries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/models', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsModelsListParams,
    query: V3Model.translateProjectsLocationsModelsListQuery,
    response: { 200: 'ListModelsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists models.',
      operationId: 'translate.projects.locations.models.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .post('/v3/:parent/models', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsModelsCreateParams,
    query: V3Model.translateProjectsLocationsModelsCreateQuery,
    body: 'Model',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a Model.',
      operationId: 'translate.projects.locations.models.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
  .get('/v3/:parent/supportedLanguages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3Model.translateProjectsLocationsGetSupportedLanguagesParams,
    query: V3Model.translateProjectsLocationsGetSupportedLanguagesQuery,
    response: { 200: 'SupportedLanguages' },
    detail: {
      tags: ['projects'],
      description: 'Returns a list of supported languages for translation.',
      operationId: 'translate.projects.locations.getSupportedLanguages',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-translation'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-translation'],
        },
      ],
    },
  })
