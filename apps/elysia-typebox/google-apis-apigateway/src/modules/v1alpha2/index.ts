import { Elysia } from 'elysia'
import {
  ApigatewayListLocationsResponseSchema,
  ApigatewayListOperationsResponseSchema,
  ApigatewayLocationSchema,
  ApigatewayOperationSchema,
  ApigatewayStatusSchema,
  EmptySchema,
} from '../../components/schemas'
import { V1alpha2Model } from './model'

export const v1alpha2 = new Elysia()
  .model({
    ApigatewayListLocationsResponse: ApigatewayListLocationsResponseSchema,
    ApigatewayListOperationsResponse: ApigatewayListOperationsResponseSchema,
    ApigatewayLocation: ApigatewayLocationSchema,
    ApigatewayOperation: ApigatewayOperationSchema,
    ApigatewayStatus: ApigatewayStatusSchema,
    Empty: EmptySchema,
  })
  .get('/v1alpha2/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha2Model.apigatewayProjectsLocationsOperationsGetParams,
    query: V1alpha2Model.apigatewayProjectsLocationsOperationsGetQuery,
    response: { 200: 'ApigatewayOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'apigateway.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1alpha2/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha2Model.apigatewayProjectsLocationsOperationsDeleteParams,
    query: V1alpha2Model.apigatewayProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'apigateway.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha2/:name/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha2Model.apigatewayProjectsLocationsListParams,
    query: V1alpha2Model.apigatewayProjectsLocationsListQuery,
    response: { 200: 'ApigatewayListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'apigateway.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha2/:name/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha2Model.apigatewayProjectsLocationsOperationsListParams,
    query: V1alpha2Model.apigatewayProjectsLocationsOperationsListQuery,
    response: { 200: 'ApigatewayListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'apigateway.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
