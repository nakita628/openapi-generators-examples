import { Elysia } from 'elysia'
import {
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaAcceleratorConfigSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaAutoscaleSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateInstanceRequestSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateWorkerPoolRequestSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicySchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaInstanceSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesResponseSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsResponseSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaSchedulerNotificationConfigSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateWorkerPoolRequestSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerConfigSchema,
  GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerPoolSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1alphaModel } from './model'

export const v1alpha = new Elysia()
  .model({
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaAcceleratorConfig:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaAcceleratorConfigSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaAutoscale:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaAutoscaleSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateInstanceRequest:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateInstanceRequestSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateWorkerPoolRequest:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateWorkerPoolRequestSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicy:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicySchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeature:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaFeaturePolicyFeatureSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaInstance:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaInstanceSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesResponse:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesResponseSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsResponse:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsResponseSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaSchedulerNotificationConfig:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaSchedulerNotificationConfigSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateWorkerPoolRequest:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateWorkerPoolRequestSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerConfig:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerConfigSchema,
    GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerPool:
      GoogleDevtoolsRemotebuildexecutionAdminV1alphaWorkerPoolSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1alpha/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.remotebuildexecutionProjectsOperationsGetParams,
    query: V1alphaModel.remotebuildexecutionProjectsOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'remotebuildexecution.projects.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1alpha/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.remotebuildexecutionProjectsInstancesWorkerpoolsDeleteParams,
    query: V1alphaModel.remotebuildexecutionProjectsInstancesWorkerpoolsDeleteQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes the specified worker pool. Returns a long running operation, which contains a `google.protobuf.Empty` response on completion. While the long running operation is in progress, any call to `GetWorkerPool` returns a worker pool in state `DELETING`.',
      operationId: 'remotebuildexecution.projects.instances.workerpools.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1alpha/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.remotebuildexecutionProjectsInstancesWorkerpoolsPatchParams,
    query: V1alphaModel.remotebuildexecutionProjectsInstancesWorkerpoolsPatchQuery,
    body: 'GoogleDevtoolsRemotebuildexecutionAdminV1alphaUpdateWorkerPoolRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates an existing worker pool with a specified size and/or configuration. Returns a long running operation, which contains a worker pool on completion. While the long running operation is in progress, any call to `GetWorkerPool` returns a worker pool in state `UPDATING`.',
      operationId: 'remotebuildexecution.projects.instances.workerpools.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha/:parent/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.remotebuildexecutionProjectsInstancesListParams,
    query: V1alphaModel.remotebuildexecutionProjectsInstancesListQuery,
    response: { 200: 'GoogleDevtoolsRemotebuildexecutionAdminV1alphaListInstancesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists instances in a project.',
      operationId: 'remotebuildexecution.projects.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha/:parent/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.remotebuildexecutionProjectsInstancesCreateParams,
    query: V1alphaModel.remotebuildexecutionProjectsInstancesCreateQuery,
    body: 'GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateInstanceRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new instance in the specified region. Returns a long running operation which contains an instance on completion. While the long running operation is in progress, any call to `GetInstance` returns an instance in state `CREATING`.',
      operationId: 'remotebuildexecution.projects.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1alpha/:parent/workerpools', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.remotebuildexecutionProjectsInstancesWorkerpoolsListParams,
    query: V1alphaModel.remotebuildexecutionProjectsInstancesWorkerpoolsListQuery,
    response: { 200: 'GoogleDevtoolsRemotebuildexecutionAdminV1alphaListWorkerPoolsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists worker pools in an instance.',
      operationId: 'remotebuildexecution.projects.instances.workerpools.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1alpha/:parent/workerpools', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.remotebuildexecutionProjectsInstancesWorkerpoolsCreateParams,
    query: V1alphaModel.remotebuildexecutionProjectsInstancesWorkerpoolsCreateQuery,
    body: 'GoogleDevtoolsRemotebuildexecutionAdminV1alphaCreateWorkerPoolRequest',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new worker pool with a specified size and configuration. Returns a long running operation which contains a worker pool on completion. While the long running operation is in progress, any call to `GetWorkerPool` returns a worker pool in state `CREATING`.',
      operationId: 'remotebuildexecution.projects.instances.workerpools.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
