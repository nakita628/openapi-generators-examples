import { Elysia, t } from 'elysia'
import {
  EdgejobsEdgeJobCreateFromFileContentPayloadSchema,
  EdgejobsEdgeJobFileResponseSchema,
  EdgejobsEdgeJobUpdatePayloadSchema,
  EdgejobsFileResponseSchema,
  EdgejobsTaskContainerSchema,
  PortainerEdgeGroupSchema,
  PortainerEdgeJobSchema,
  PortainerEdgeJobEndpointMetaSchema,
  PortainerEdgeJobLogsStatusSchema,
  RoarRoarPortainerEndpointIDSchema,
} from '../../components/schemas'
import { EdgeJobsModel } from './model'

export const edgeJobs = new Elysia()
  .model({
    EdgejobsEdgeJobCreateFromFileContentPayload: EdgejobsEdgeJobCreateFromFileContentPayloadSchema,
    EdgejobsEdgeJobFileResponse: EdgejobsEdgeJobFileResponseSchema,
    EdgejobsEdgeJobUpdatePayload: EdgejobsEdgeJobUpdatePayloadSchema,
    EdgejobsFileResponse: EdgejobsFileResponseSchema,
    EdgejobsTaskContainer: EdgejobsTaskContainerSchema,
    PortainerEdgeGroup: PortainerEdgeGroupSchema,
    PortainerEdgeJob: PortainerEdgeJobSchema,
    PortainerEdgeJobEndpointMeta: PortainerEdgeJobEndpointMetaSchema,
    PortainerEdgeJobLogsStatus: PortainerEdgeJobLogsStatusSchema,
    RoarRoarPortainerEndpointID: RoarRoarPortainerEndpointIDSchema,
  })
  .get('/edge_jobs', () => { throw new Error('Not implemented') }, {
    response: {
      200: EdgeJobsModel.EdgeJobListResponse200,
      400: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Fetch EdgeJobs list',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/edge_jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeJobsModel.EdgeJobInspectParams,
    response: { 200: 'PortainerEdgeJob', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Inspect an EdgeJob',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/edge_jobs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EdgeJobsModel.EdgeJobUpdateParams,
    body: 'EdgejobsEdgeJobUpdatePayload',
    response: { 200: 'PortainerEdgeJob', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Update an EdgeJob',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/edge_jobs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeJobsModel.EdgeJobDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Delete an EdgeJob',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/edge_jobs/:id/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeJobsModel.EdgeJobFileParams,
    response: { 200: 'EdgejobsEdgeJobFileResponse', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Fetch a file of an EdgeJob',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/edge_jobs/:id/tasks', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeJobsModel.EdgeJobTasksListParams,
    response: {
      200: EdgeJobsModel.EdgeJobTasksListResponse200,
      400: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Fetch the list of tasks on an EdgeJob',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobTasksList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/edge_jobs/:id/tasks/:taskID/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeJobsModel.EdgeJobTaskLogsInspectParams,
    response: { 200: 'EdgejobsFileResponse', 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Fetch the log for a specifc task on an EdgeJob',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobTaskLogsInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/edge_jobs/:id/tasks/:taskID/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeJobsModel.EdgeJobTasksCollectParams,
    response: { 204: t.Void(), 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Collect the log for a specifc task on an EdgeJob',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobTasksCollect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/edge_jobs/:id/tasks/:taskID/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: EdgeJobsModel.EdgeJobTasksClearParams,
    response: { 204: t.Void(), 400: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Clear the log for a specifc task on an EdgeJob',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobTasksClear',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/edge_jobs/create/file', ({ body }) => { throw new Error('Not implemented') }, {
    body: EdgeJobsModel.EdgeJobCreateFileBody,
    response: { 200: 'PortainerEdgeGroup', 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Create an EdgeJob from a file',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobCreateFile',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/edge_jobs/create/string', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EdgejobsEdgeJobCreateFromFileContentPayload',
    response: { 200: 'PortainerEdgeGroup', 500: t.Void(), 503: t.Void() },
    detail: {
      tags: ['edge_jobs'],
      summary: 'Create an EdgeJob from a text',
      description: '**Access policy**: administrator',
      operationId: 'EdgeJobCreateString',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
