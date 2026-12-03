import { Elysia } from 'elysia'
import {
  CollectionLinksSchema,
  CollectionMetadataSchema,
  ErrorNotFoundSchema,
  IDSchema,
  ServiceCredentialSchema,
  ServiceCredentialsCollectionSchema,
} from '../../components/schemas'
import { ServiceCredentialsModel } from './model'

export const serviceCredentials = new Elysia()
  .model({
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ID: IDSchema,
    ServiceCredential: ServiceCredentialSchema,
    ServiceCredentialsCollection: ServiceCredentialsCollectionSchema,
  })
  .get('/service_credentials', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServiceCredentialsModel.listServiceCredentialsQuery,
    response: { 200: 'ServiceCredentialsCollection' },
    detail: {
      tags: ['ServiceCredential'],
      summary: 'List ServiceCredentials',
      description: 'Returns an array of ServiceCredential objects',
      operationId: 'listServiceCredentials',
    },
  })
  .get('/service_credentials/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceCredentialsModel.showServiceCredentialParams,
    response: { 200: 'ServiceCredential', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceCredential'],
      summary: 'Show an existing ServiceCredential',
      description: 'Returns a ServiceCredential object',
      operationId: 'showServiceCredential',
    },
  })
