import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShuttleJobSchema,
  ShuttleJobCreateRequestSchema,
  ShuttleJobPermissionConflictStrategySchema,
  ShuttleJobStartRequestSchema,
  ShuttleJobUpdateRequestSchema,
  ShuttleJobsSchema,
} from '../../components/schemas'
import { ShuttleJobsModel } from './model'

export const shuttleJobs = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttleJob: ShuttleJobSchema,
    ShuttleJobCreateRequest: ShuttleJobCreateRequestSchema,
    ShuttleJobPermissionConflictStrategy: ShuttleJobPermissionConflictStrategySchema,
    ShuttleJobStartRequest: ShuttleJobStartRequestSchema,
    ShuttleJobUpdateRequest: ShuttleJobUpdateRequestSchema,
    ShuttleJobs: ShuttleJobsSchema,
  })
  .get('/shuttle_jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttleJobsModel.getShuttleJobsV20260Query,
    headers: ShuttleJobsModel.getShuttleJobsV20260Headers,
    response: {
      200: 'ShuttleJobs',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle jobs',
      description:
        'Returns a paginated list of shuttle jobs accessible to the authenticated\nuser.',
      operationId: 'get_shuttle_jobs_v2026.0',
    },
  })
  .post('/shuttle_jobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShuttleJobsModel.postShuttleJobsV20260Headers,
    body: 'ShuttleJobCreateRequest',
    response: {
      201: 'ShuttleJob',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Create shuttle job',
      description:
        'Creates a new shuttle job that describes a migration from the given source\nsystem into Box.',
      operationId: 'post_shuttle_jobs_v2026.0',
    },
  })
  .get('/shuttle_jobs/:shuttle_job_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleJobsModel.getShuttleJobsIdV20260Params,
    headers: ShuttleJobsModel.getShuttleJobsIdV20260Headers,
    response: {
      200: 'ShuttleJob',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Get shuttle job by ID',
      description:
        'Returns details for a single shuttle job identified by its ID, including\nits current state, mapping-preparation state, and configured source system.',
      operationId: 'get_shuttle_jobs_id_v2026.0',
    },
  })
  .put('/shuttle_jobs/:shuttle_job_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShuttleJobsModel.putShuttleJobsIdV20260Params,
    headers: ShuttleJobsModel.putShuttleJobsIdV20260Headers,
    body: 'ShuttleJobUpdateRequest',
    response: {
      200: 'ShuttleJob',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Update shuttle job',
      description:
        'Updates the mutable properties of an existing shuttle job identified by its\nID. Only the fields supplied in the request body are changed.',
      operationId: 'put_shuttle_jobs_id_v2026.0',
    },
  })
  .delete('/shuttle_jobs/:shuttle_job_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleJobsModel.deleteShuttleJobsIdV20260Params,
    headers: ShuttleJobsModel.deleteShuttleJobsIdV20260Headers,
    response: {
      204: t.Void(),
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Delete shuttle job',
      description:
        'Permanently deletes the shuttle job identified by its ID. This does not\naffect content that has already been migrated.',
      operationId: 'delete_shuttle_jobs_id_v2026.0',
    },
  })
  .post('/shuttle_jobs/:shuttle_job_id/start', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShuttleJobsModel.postShuttleJobsIdStartV20260Params,
    headers: ShuttleJobsModel.postShuttleJobsIdStartV20260Headers,
    body: 'ShuttleJobStartRequest',
    response: {
      202: t.Void(),
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Start shuttle job',
      description:
        'Starts the job in the given mode. When no body is provided the job runs in\nsimulation mode.',
      operationId: 'post_shuttle_jobs_id_start_v2026.0',
    },
  })
  .post('/shuttle_jobs/:shuttle_job_id/stop', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleJobsModel.postShuttleJobsIdStopV20260Params,
    headers: ShuttleJobsModel.postShuttleJobsIdStopV20260Headers,
    response: {
      202: t.Void(),
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Stop shuttle job',
      description:
        'Stops a running shuttle job identified by its ID. Any work already in\nprogress is allowed to finish before the job transitions to a stopped\nstate.',
      operationId: 'post_shuttle_jobs_id_stop_v2026.0',
    },
  })
  .post('/shuttle_jobs/:shuttle_job_id/prepare_migration', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleJobsModel.postShuttleJobsIdPrepareMigrationV20260Params,
    headers: ShuttleJobsModel.postShuttleJobsIdPrepareMigrationV20260Headers,
    response: {
      202: t.Void(),
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Prepare migration',
      description:
        'Validates the configured account and path mappings before a transfer. Only\nrelevant when account mapping is enabled.',
      operationId: 'post_shuttle_jobs_id_prepare_migration_v2026.0',
    },
  })
