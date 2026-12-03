import { Elysia, t } from 'elysia'
import { AdminModel } from './model'

export const admin = new Elysia()
  .get('/__admin/mappings', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.get__adminMappingsQuery,
    response: { 200: AdminModel.get__adminMappingsResponse200 },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Get all stub mappings',
      operationId: 'get__adminMappings',
    },
  })
  .post('/__admin/mappings', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminMappingsBody,
    response: { 201: AdminModel.post__adminMappingsResponse201 },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Create a new stub mapping',
      operationId: 'post__adminMappings',
    },
  })
  .delete('/__admin/mappings', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Delete all stub mappings',
      operationId: 'delete__adminMappings',
    },
  })
  .post('/__admin/mappings/find-by-metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminMappingsFindByMetadataBody,
    response: { 200: AdminModel.post__adminMappingsFindByMetadataResponse200 },
    detail: {
      tags: ['Stub Mappings'],
      description: 'Find stubs by matching on their metadata',
      operationId: 'post__adminMappingsFindByMetadata',
    },
  })
  .post('/__admin/mappings/import', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Import stub mappings',
      description: 'Import given stub mappings to the backing store',
      operationId: 'post__adminMappingsImport',
    },
  })
  .post('/__admin/mappings/remove-by-metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminMappingsRemoveByMetadataBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Delete stub mappings matching metadata',
      operationId: 'post__adminMappingsRemoveByMetadata',
    },
  })
  .post('/__admin/mappings/reset', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Reset stub mappings',
      description: 'Restores stub mappings to the defaults defined back in the backing store',
      operationId: 'post__adminMappingsReset',
    },
  })
  .post('/__admin/mappings/save', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Persist stub mappings',
      description: 'Save all persistent stub mappings to the backing store',
      operationId: 'post__adminMappingsSave',
    },
  })
  .get('/__admin/mappings/:stubMappingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.get__adminMappingsByStubMappingIdParams,
    response: { 200: AdminModel.get__adminMappingsByStubMappingIdResponse200, 404: t.Void() },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Get stub mapping by ID',
      operationId: 'get__adminMappingsByStubMappingId',
    },
  })
  .put('/__admin/mappings/:stubMappingId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.put__adminMappingsByStubMappingIdParams,
    body: AdminModel.put__adminMappingsByStubMappingIdBody,
    response: { 200: AdminModel.put__adminMappingsByStubMappingIdResponse200, 404: t.Void() },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Update a stub mapping',
      operationId: 'put__adminMappingsByStubMappingId',
    },
  })
  .delete('/__admin/mappings/:stubMappingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.delete__adminMappingsByStubMappingIdParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Stub Mappings'],
      summary: 'Delete a stub mapping',
      operationId: 'delete__adminMappingsByStubMappingId',
    },
  })
  .post('/__admin/near-misses/request', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminNearMissesRequestBody,
    response: { 200: AdminModel.post__adminNearMissesRequestResponse200 },
    detail: {
      tags: ['Near Misses'],
      summary: 'Find near misses matching specific request',
      description: 'Find at most 3 near misses for closest stub mappings to the specified request',
      operationId: 'post__adminNearMissesRequest',
    },
  })
  .post('/__admin/near-misses/request-pattern', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminNearMissesRequestPatternBody,
    response: { 200: AdminModel.post__adminNearMissesRequestPatternResponse200 },
    detail: {
      tags: ['Near Misses'],
      summary: 'Find near misses matching request pattern',
      description:
        'Find at most 3 near misses for closest logged requests to the specified request pattern',
      operationId: 'post__adminNearMissesRequestPattern',
    },
  })
  .post('/__admin/recordings/snapshot', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminRecordingsSnapshotBody,
    response: { 200: AdminModel.post__adminRecordingsSnapshotResponse200 },
    detail: {
      tags: ['Recordings'],
      summary: 'Take a snapshot recording',
      operationId: 'post__adminRecordingsSnapshot',
    },
  })
  .post('/__admin/recordings/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminRecordingsStartBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Recordings'],
      summary: 'Start recording',
      description: 'Begin recording stub mappings',
      operationId: 'post__adminRecordingsStart',
    },
  })
  .get('/__admin/recordings/status', () => { throw new Error('Not implemented') }, {
    response: { 200: AdminModel.get__adminRecordingsStatusResponse200 },
    detail: {
      tags: ['Recordings'],
      summary: 'Get recording status',
      operationId: 'get__adminRecordingsStatus',
    },
  })
  .post('/__admin/recordings/stop', () => { throw new Error('Not implemented') }, {
    response: { 200: AdminModel.post__adminRecordingsStopResponse200 },
    detail: {
      tags: ['Recordings'],
      summary: 'Stop recording',
      description: 'End recording of stub mappings',
      operationId: 'post__adminRecordingsStop',
    },
  })
  .get('/__admin/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.get__adminRequestsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Requests'],
      summary: 'Get all requests in journal',
      operationId: 'get__adminRequests',
    },
  })
  .delete('/__admin/requests', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Requests'],
      summary: 'Delete all requests in journal',
      operationId: 'delete__adminRequests',
    },
  })
  .post('/__admin/requests/count', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminRequestsCountBody,
    response: { 200: AdminModel.post__adminRequestsCountResponse200 },
    detail: {
      tags: ['Requests'],
      summary: 'Count requests by criteria',
      description: 'Count requests logged in the journal matching the specified criteria',
      operationId: 'post__adminRequestsCount',
    },
  })
  .post('/__admin/requests/find', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminRequestsFindBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Requests'],
      summary: 'Find requests by criteria',
      description:
        'Retrieve details of requests logged in the journal matching the specified criteria',
      operationId: 'post__adminRequestsFind',
    },
  })
  .post('/__admin/requests/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminRequestsRemoveBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Requests'],
      summary: 'Remove requests by criteria',
      description: 'Removed requests logged in the journal matching the specified criteria',
      operationId: 'post__adminRequestsRemove',
    },
  })
  .post('/__admin/requests/remove-by-metadata', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminRequestsRemoveByMetadataBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Requests'],
      summary: 'Delete requests mappings matching metadata',
      operationId: 'post__adminRequestsRemoveByMetadata',
    },
  })
  .post('/__admin/requests/reset', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Requests'],
      summary: 'Empty the request journal',
      operationId: 'post__adminRequestsReset',
    },
  })
  .get('/__admin/requests/unmatched', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Requests'],
      summary: 'Find unmatched requests',
      description: "Get details of logged requests that weren't matched by any stub mapping",
      operationId: 'get__adminRequestsUnmatched',
    },
  })
  .get('/__admin/requests/unmatched/near-misses', () => { throw new Error('Not implemented') }, {
    response: { 200: AdminModel.get__adminRequestsUnmatchedNearMissesResponse200 },
    detail: {
      tags: ['Near Misses'],
      description: 'Retrieve near-misses for all unmatched requests',
      operationId: 'get__adminRequestsUnmatchedNearMisses',
    },
  })
  .get('/__admin/requests/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.get__adminRequestsByRequestIdParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Requests'],
      summary: 'Get request by ID',
      operationId: 'get__adminRequestsByRequestId',
    },
  })
  .delete('/__admin/requests/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.delete__adminRequestsByRequestIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Requests'],
      summary: 'Delete request by ID',
      operationId: 'delete__adminRequestsByRequestId',
    },
  })
  .post('/__admin/reset', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Reset mappings and request journal',
      description: 'Reset mappings to the default state and reset the request journal',
      operationId: 'post__adminReset',
    },
  })
  .get('/__admin/scenarios', () => { throw new Error('Not implemented') }, {
    response: { 200: AdminModel.get__adminScenariosResponse200 },
    detail: {
      tags: ['Scenarios'],
      summary: 'Get all scenarios',
      operationId: 'get__adminScenarios',
    },
  })
  .post('/__admin/scenarios/reset', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Scenarios'],
      summary: 'Reset the state of all scenarios',
      operationId: 'post__adminScenariosReset',
    },
  })
  .post('/__admin/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.post__adminSettingsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Update global settings',
      operationId: 'post__adminSettings',
    },
  })
  .post('/__admin/shutdown', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['System'],
      description: 'Shutdown the WireMock server',
      operationId: 'post__adminShutdown',
    },
  })
