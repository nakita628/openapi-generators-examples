import { Elysia } from 'elysia'
import {
  AdminUserSchema,
  ContactCenterSchema,
  EmptySchema,
  InstanceConfigSchema,
  ListContactCentersResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  OperationSchema,
  SAMLParamsSchema,
  StatusSchema,
  URIsSchema,
} from '../../components/schemas'
import { V1alpha1Model } from './model'

export const v1alpha1 = new Elysia()
  .model({
    AdminUser: AdminUserSchema,
    ContactCenter: ContactCenterSchema,
    Empty: EmptySchema,
    InstanceConfig: InstanceConfigSchema,
    ListContactCentersResponse: ListContactCentersResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Operation: OperationSchema,
    SAMLParams: SAMLParamsSchema,
    Status: StatusSchema,
    URIs: URIsSchema,
  })
  .get('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.contactcenteraiplatformProjectsLocationsOperationsGetParams,
    query: V1alpha1Model.contactcenteraiplatformProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'contactcenteraiplatform.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1alpha1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.contactcenteraiplatformProjectsLocationsOperationsDeleteParams,
    query: V1alpha1Model.contactcenteraiplatformProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'contactcenteraiplatform.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1alpha1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.contactcenteraiplatformProjectsLocationsContactCentersPatchParams,
    query: V1alpha1Model.contactcenteraiplatformProjectsLocationsContactCentersPatchQuery,
    body: 'ContactCenter',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the parameters of a single ContactCenter.',
      operationId: 'contactcenteraiplatform.projects.locations.contactCenters.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.contactcenteraiplatformProjectsLocationsListParams,
    query: V1alpha1Model.contactcenteraiplatformProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'contactcenteraiplatform.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.contactcenteraiplatformProjectsLocationsOperationsListParams,
    query: V1alpha1Model.contactcenteraiplatformProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'contactcenteraiplatform.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha1/:parent/contactCenters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.contactcenteraiplatformProjectsLocationsContactCentersListParams,
    query: V1alpha1Model.contactcenteraiplatformProjectsLocationsContactCentersListQuery,
    response: { 200: 'ListContactCentersResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists ContactCenters in a given project and location.',
      operationId: 'contactcenteraiplatform.projects.locations.contactCenters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha1/:parent/contactCenters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alpha1Model.contactcenteraiplatformProjectsLocationsContactCentersCreateParams,
    query: V1alpha1Model.contactcenteraiplatformProjectsLocationsContactCentersCreateQuery,
    body: 'ContactCenter',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new ContactCenter in a given project and location.',
      operationId: 'contactcenteraiplatform.projects.locations.contactCenters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
