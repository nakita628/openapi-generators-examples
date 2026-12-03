import { Elysia } from 'elysia'
import {
  CloudSqlCredentialSchema,
  CloudSqlPropertiesSchema,
  ConnectionSchema,
  ConnectionCredentialSchema,
  EmptySchema,
  ListConnectionsResponseSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    CloudSqlCredential: CloudSqlCredentialSchema,
    CloudSqlProperties: CloudSqlPropertiesSchema,
    Connection: ConnectionSchema,
    ConnectionCredential: ConnectionCredentialSchema,
    Empty: EmptySchema,
    ListConnectionsResponse: ListConnectionsResponseSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsGetParams,
    query: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsGetQuery,
    response: { 200: 'Connection' },
    detail: {
      tags: ['projects'],
      description: 'Returns specified connection.',
      operationId: 'bigqueryconnection.projects.locations.connections.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsDeleteParams,
    query: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes connection and associated credential.',
      operationId: 'bigqueryconnection.projects.locations.connections.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsUpdateCredentialParams,
    query: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsUpdateCredentialQuery,
    body: 'ConnectionCredential',
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Sets the credential for the specified connection.',
      operationId: 'bigqueryconnection.projects.locations.connections.updateCredential',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsListParams,
    query: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsListQuery,
    response: { 200: 'ListConnectionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns a list of connections in the given project.',
      operationId: 'bigqueryconnection.projects.locations.connections.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/connections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsCreateParams,
    query: V1beta1Model.bigqueryconnectionProjectsLocationsConnectionsCreateQuery,
    body: 'Connection',
    response: { 200: 'Connection' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new connection.',
      operationId: 'bigqueryconnection.projects.locations.connections.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigquery'],
          Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
