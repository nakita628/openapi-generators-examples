import { Elysia } from 'elysia'
import {
  ListOperationsResponseSchema,
  OperationSchema,
  StatusSchema,
} from '../../components/schemas'
import { V2beta1Model } from './model'

export const v2beta1 = new Elysia()
  .model({
    ListOperationsResponse: ListOperationsResponseSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
  })
  .get('/v2beta1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.speechProjectsLocationsOperationsGetParams,
    query: V2beta1Model.speechProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'speech.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta1/:name/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.speechProjectsLocationsOperationsListParams,
    query: V2beta1Model.speechProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists operations that match the specified filter in the request. If the server doesn\'t support this method, it returns `UNIMPLEMENTED`. NOTE: the `name` binding allows API services to override the binding to use different resource name schemes, such as `users/*/operations`. To override the binding, API services can add a binding such as `"/v1/{name=users/*}/operations"` to their service configuration. For backwards compatibility, the default name includes the operations collection id, however overriding users must ensure the name binding is the parent resource, without the operations collection id.',
      operationId: 'speech.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
