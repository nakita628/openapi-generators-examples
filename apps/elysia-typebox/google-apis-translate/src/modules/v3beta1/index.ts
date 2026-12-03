import { Elysia } from 'elysia'
import {
  EmptySchema,
  GcsSourceSchema,
  GlossarySchema,
  GlossaryInputConfigSchema,
  LanguageCodePairSchema,
  LanguageCodesSetSchema,
  ListGlossariesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  OperationSchema,
  StatusSchema,
  SupportedLanguageSchema,
  SupportedLanguagesSchema,
} from '../../components/schemas'
import { V3beta1Model } from './model'

export const v3beta1 = new Elysia()
  .model({
    Empty: EmptySchema,
    GcsSource: GcsSourceSchema,
    Glossary: GlossarySchema,
    GlossaryInputConfig: GlossaryInputConfigSchema,
    LanguageCodePair: LanguageCodePairSchema,
    LanguageCodesSet: LanguageCodesSetSchema,
    ListGlossariesResponse: ListGlossariesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
    SupportedLanguage: SupportedLanguageSchema,
    SupportedLanguages: SupportedLanguagesSchema,
  })
  .get('/v3beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.translateProjectsLocationsOperationsGetParams,
    query: V3beta1Model.translateProjectsLocationsOperationsGetQuery,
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
  .delete('/v3beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.translateProjectsLocationsOperationsDeleteParams,
    query: V3beta1Model.translateProjectsLocationsOperationsDeleteQuery,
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
  .get('/v3beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.translateProjectsLocationsListParams,
    query: V3beta1Model.translateProjectsLocationsListQuery,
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
  .get('/v3beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.translateProjectsLocationsOperationsListParams,
    query: V3beta1Model.translateProjectsLocationsOperationsListQuery,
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
  .get('/v3beta1/:parent/glossaries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.translateProjectsLocationsGlossariesListParams,
    query: V3beta1Model.translateProjectsLocationsGlossariesListQuery,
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
  .post('/v3beta1/:parent/glossaries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.translateProjectsLocationsGlossariesCreateParams,
    query: V3beta1Model.translateProjectsLocationsGlossariesCreateQuery,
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
  .get('/v3beta1/:parent/supportedLanguages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V3beta1Model.translateProjectsLocationsGetSupportedLanguagesParams,
    query: V3beta1Model.translateProjectsLocationsGetSupportedLanguagesQuery,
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
