import { Elysia } from 'elysia'
import {
  CollectionLinksSchema,
  CollectionMetadataSchema,
  ErrorNotFoundSchema,
  IDSchema,
  ServiceCredentialTypeSchema,
  ServiceCredentialTypesCollectionSchema,
} from '../../components/schemas'
import { ServiceCredentialTypesModel } from './model'

export const serviceCredentialTypes = new Elysia()
  .model({
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ID: IDSchema,
    ServiceCredentialType: ServiceCredentialTypeSchema,
    ServiceCredentialTypesCollection: ServiceCredentialTypesCollectionSchema,
  })
  .get('/service_credential_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServiceCredentialTypesModel.listServiceCredentialTypesQuery,
    response: { 200: 'ServiceCredentialTypesCollection' },
    detail: {
      tags: ['ServiceCredentialType'],
      summary: 'List ServiceCredentialTypes',
      description: 'Returns an array of ServiceCredentialType objects',
      operationId: 'listServiceCredentialTypes',
    },
  })
  .get('/service_credential_types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceCredentialTypesModel.showServiceCredentialTypeParams,
    response: { 200: 'ServiceCredentialType', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceCredentialType'],
      summary: 'Show an existing ServiceCredentialType',
      description: 'Returns a ServiceCredentialType object',
      operationId: 'showServiceCredentialType',
    },
  })
