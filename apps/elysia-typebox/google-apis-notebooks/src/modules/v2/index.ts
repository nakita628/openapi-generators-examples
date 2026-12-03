import { Elysia } from 'elysia'
import {
  EmptySchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  OperationSchema,
  StatusSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    Empty: EmptySchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
  })
  .get('/v2/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.notebooksProjectsLocationsOperationsGetParams,
    query: V2Model.notebooksProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'notebooks.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.notebooksProjectsLocationsOperationsDeleteParams,
    query: V2Model.notebooksProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'notebooks.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:name/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.notebooksProjectsLocationsListParams,
    query: V2Model.notebooksProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'notebooks.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:name/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.notebooksProjectsLocationsOperationsListParams,
    query: V2Model.notebooksProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'notebooks.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
