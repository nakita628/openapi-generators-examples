import { Elysia } from 'elysia'
import {
  EmptySchema,
  GoogleCloudMemcacheV1beta2MaintenancePolicySchema,
  InstanceSchema,
  InstanceMessageSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  MaintenanceScheduleSchema,
  MemcacheParametersSchema,
  NodeSchema,
  NodeConfigSchema,
  OperationSchema,
  StatusSchema,
  TimeOfDaySchema,
  WeeklyMaintenanceWindowSchema,
} from '../../components/schemas'
import { V1beta2Model } from './model'

export const v1beta2 = new Elysia()
  .model({
    Empty: EmptySchema,
    GoogleCloudMemcacheV1beta2MaintenancePolicy: GoogleCloudMemcacheV1beta2MaintenancePolicySchema,
    Instance: InstanceSchema,
    InstanceMessage: InstanceMessageSchema,
    ListInstancesResponse: ListInstancesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    MaintenanceSchedule: MaintenanceScheduleSchema,
    MemcacheParameters: MemcacheParametersSchema,
    Node: NodeSchema,
    NodeConfig: NodeConfigSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
    TimeOfDay: TimeOfDaySchema,
    WeeklyMaintenanceWindow: WeeklyMaintenanceWindowSchema,
  })
  .get('/v1beta2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.memcacheProjectsLocationsOperationsGetParams,
    query: V1beta2Model.memcacheProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'memcache.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.memcacheProjectsLocationsOperationsDeleteParams,
    query: V1beta2Model.memcacheProjectsLocationsOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'memcache.projects.locations.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.memcacheProjectsLocationsInstancesPatchParams,
    query: V1beta2Model.memcacheProjectsLocationsInstancesPatchQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates an existing Instance in a given project and location.',
      operationId: 'memcache.projects.locations.instances.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.memcacheProjectsLocationsListParams,
    query: V1beta2Model.memcacheProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'memcache.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.memcacheProjectsLocationsOperationsListParams,
    query: V1beta2Model.memcacheProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'memcache.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.memcacheProjectsLocationsInstancesListParams,
    query: V1beta2Model.memcacheProjectsLocationsInstancesListQuery,
    response: { 200: 'ListInstancesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Instances in a given location.',
      operationId: 'memcache.projects.locations.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta2/:parent/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.memcacheProjectsLocationsInstancesCreateParams,
    query: V1beta2Model.memcacheProjectsLocationsInstancesCreateQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Instance in a given location.',
      operationId: 'memcache.projects.locations.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
