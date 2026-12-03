import { Elysia } from 'elysia'
import {
  EmptySchema,
  InstanceSchema,
  InstanceAuthStringSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  MaintenancePolicySchema,
  MaintenanceScheduleSchema,
  NodeInfoSchema,
  OperationSchema,
  PersistenceConfigSchema,
  StatusSchema,
  TimeOfDaySchema,
  TlsCertificateSchema,
  WeeklyMaintenanceWindowSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Empty: EmptySchema,
    Instance: InstanceSchema,
    InstanceAuthString: InstanceAuthStringSchema,
    ListInstancesResponse: ListInstancesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    MaintenancePolicy: MaintenancePolicySchema,
    MaintenanceSchedule: MaintenanceScheduleSchema,
    NodeInfo: NodeInfoSchema,
    Operation: OperationSchema,
    PersistenceConfig: PersistenceConfigSchema,
    Status: StatusSchema,
    TimeOfDay: TimeOfDaySchema,
    TlsCertificate: TlsCertificateSchema,
    WeeklyMaintenanceWindow: WeeklyMaintenanceWindowSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.redisProjectsLocationsOperationsGetParams,
    query: V1Model.redisProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'redis.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.redisProjectsLocationsOperationsDeleteParams,
    query: V1Model.redisProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'redis.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.redisProjectsLocationsInstancesPatchParams,
    query: V1Model.redisProjectsLocationsInstancesPatchQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the metadata and configuration of a specific Redis instance. Completed longrunning.Operation will contain the new instance object in the response field. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.',
      operationId: 'redis.projects.locations.instances.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/authString', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.redisProjectsLocationsInstancesGetAuthStringParams,
    query: V1Model.redisProjectsLocationsInstancesGetAuthStringQuery,
    response: { 200: 'InstanceAuthString' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the AUTH string for a Redis instance. If AUTH is not enabled for the instance the response will be empty. This information is not included in the details returned to GetInstance.',
      operationId: 'redis.projects.locations.instances.getAuthString',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.redisProjectsLocationsListParams,
    query: V1Model.redisProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'redis.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.redisProjectsLocationsOperationsListParams,
    query: V1Model.redisProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'redis.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.redisProjectsLocationsInstancesListParams,
    query: V1Model.redisProjectsLocationsInstancesListQuery,
    response: { 200: 'ListInstancesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all Redis instances owned by a project in either the specified location (region) or all locations. The location should have the following format: * `projects/{project_id}/locations/{location_id}` If `location_id` is specified as `-` (wildcard), then all regions available to the project are queried, and the results are aggregated.',
      operationId: 'redis.projects.locations.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.redisProjectsLocationsInstancesCreateParams,
    query: V1Model.redisProjectsLocationsInstancesCreateQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Creates a Redis instance based on the specified tier and memory size. By default, the instance is accessible from the project's [default network](https://cloud.google.com/vpc/docs/vpc). The creation is executed asynchronously and callers may check the returned operation to track its progress. Once the operation is completed the Redis instance will be fully functional. Completed longrunning.Operation will contain the new instance object in the response field. The returned operation is automatically deleted after a few hours, so there is no need to call DeleteOperation.",
      operationId: 'redis.projects.locations.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
