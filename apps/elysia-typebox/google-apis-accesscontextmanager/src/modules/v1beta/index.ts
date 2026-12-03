import { Elysia } from 'elysia'
import {
  AccessLevelSchema,
  AccessPolicySchema,
  BasicLevelSchema,
  ConditionSchema,
  CustomLevelSchema,
  DevicePolicySchema,
  ExprSchema,
  ListAccessLevelsResponseSchema,
  ListAccessPoliciesResponseSchema,
  ListServicePerimetersResponseSchema,
  OperationSchema,
  OsConstraintSchema,
  ServicePerimeterSchema,
  ServicePerimeterConfigSchema,
  StatusSchema,
  VpcAccessibleServicesSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    AccessLevel: AccessLevelSchema,
    AccessPolicy: AccessPolicySchema,
    BasicLevel: BasicLevelSchema,
    Condition: ConditionSchema,
    CustomLevel: CustomLevelSchema,
    DevicePolicy: DevicePolicySchema,
    Expr: ExprSchema,
    ListAccessLevelsResponse: ListAccessLevelsResponseSchema,
    ListAccessPoliciesResponse: ListAccessPoliciesResponseSchema,
    ListServicePerimetersResponse: ListServicePerimetersResponseSchema,
    Operation: OperationSchema,
    OsConstraint: OsConstraintSchema,
    ServicePerimeter: ServicePerimeterSchema,
    ServicePerimeterConfig: ServicePerimeterConfigSchema,
    Status: StatusSchema,
    VpcAccessibleServices: VpcAccessibleServicesSchema,
  })
  .get('/v1beta/accessPolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1betaModel.accesscontextmanagerAccessPoliciesListQuery,
    response: { 200: 'ListAccessPoliciesResponse' },
    detail: {
      tags: ['accessPolicies'],
      description: 'List all AccessPolicies under a container.',
      operationId: 'accesscontextmanager.accessPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/accessPolicies', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1betaModel.accesscontextmanagerAccessPoliciesCreateQuery,
    body: 'AccessPolicy',
    response: { 200: 'Operation' },
    detail: {
      tags: ['accessPolicies'],
      description:
        'Create an `AccessPolicy`. Fails if this organization already has a `AccessPolicy`. The longrunning Operation will have a successful status once the `AccessPolicy` has propagated to long-lasting storage. Syntactic and basic semantic errors will be returned in `metadata` as a BadRequest proto.',
      operationId: 'accesscontextmanager.accessPolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.accesscontextmanagerOperationsGetParams,
    query: V1betaModel.accesscontextmanagerOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['operations'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'accesscontextmanager.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.accesscontextmanagerAccessPoliciesServicePerimetersDeleteParams,
    query: V1betaModel.accesscontextmanagerAccessPoliciesServicePerimetersDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['accessPolicies'],
      description:
        'Delete a Service Perimeter by resource name. The longrunning operation from this RPC will have a successful status once the Service Perimeter has been removed from long-lasting storage.',
      operationId: 'accesscontextmanager.accessPolicies.servicePerimeters.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.accesscontextmanagerAccessPoliciesServicePerimetersPatchParams,
    query: V1betaModel.accesscontextmanagerAccessPoliciesServicePerimetersPatchQuery,
    body: 'ServicePerimeter',
    response: { 200: 'Operation' },
    detail: {
      tags: ['accessPolicies'],
      description:
        'Update a Service Perimeter. The longrunning operation from this RPC will have a successful status once the changes to the Service Perimeter have propagated to long-lasting storage. Service Perimeter containing errors will result in an error response for the first error encountered.',
      operationId: 'accesscontextmanager.accessPolicies.servicePerimeters.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/accessLevels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.accesscontextmanagerAccessPoliciesAccessLevelsListParams,
    query: V1betaModel.accesscontextmanagerAccessPoliciesAccessLevelsListQuery,
    response: { 200: 'ListAccessLevelsResponse' },
    detail: {
      tags: ['accessPolicies'],
      description: 'List all Access Levels for an access policy.',
      operationId: 'accesscontextmanager.accessPolicies.accessLevels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/accessLevels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.accesscontextmanagerAccessPoliciesAccessLevelsCreateParams,
    query: V1betaModel.accesscontextmanagerAccessPoliciesAccessLevelsCreateQuery,
    body: 'AccessLevel',
    response: { 200: 'Operation' },
    detail: {
      tags: ['accessPolicies'],
      description:
        'Create an Access Level. The longrunning operation from this RPC will have a successful status once the Access Level has propagated to long-lasting storage. Access Levels containing errors will result in an error response for the first error encountered.',
      operationId: 'accesscontextmanager.accessPolicies.accessLevels.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/servicePerimeters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.accesscontextmanagerAccessPoliciesServicePerimetersListParams,
    query: V1betaModel.accesscontextmanagerAccessPoliciesServicePerimetersListQuery,
    response: { 200: 'ListServicePerimetersResponse' },
    detail: {
      tags: ['accessPolicies'],
      description: 'List all Service Perimeters for an access policy.',
      operationId: 'accesscontextmanager.accessPolicies.servicePerimeters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/servicePerimeters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.accesscontextmanagerAccessPoliciesServicePerimetersCreateParams,
    query: V1betaModel.accesscontextmanagerAccessPoliciesServicePerimetersCreateQuery,
    body: 'ServicePerimeter',
    response: { 200: 'Operation' },
    detail: {
      tags: ['accessPolicies'],
      description:
        'Create a Service Perimeter. The longrunning operation from this RPC will have a successful status once the Service Perimeter has propagated to long-lasting storage. Service Perimeters containing errors will result in an error response for the first error encountered.',
      operationId: 'accesscontextmanager.accessPolicies.servicePerimeters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
