import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  MediaSyncBodySchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { MediaModel } from './model'

export const media = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    MediaSyncBody: MediaSyncBodySchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/media/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MediaSyncBody',
    response: { 200: MediaModel.sync_media_media_sync_postResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['App'],
      summary: 'Start media sync job',
      description:
        '**Access:** Admin role required.\n\nStart an asynchronous media sync job to find and (optionally) remove orphaned media files.\n    Returns 202 with job details when queued, or 409 if a job is already running.',
      operationId: 'sync_media_media_sync_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/media/sync/current', () => { throw new Error('Not implemented') }, {
    response: { 200: MediaModel.get_media_sync_current_media_sync_current_getResponse200 },
    detail: {
      tags: ['App'],
      summary: 'Get current media sync job',
      description:
        '**Access:** Admin role required.\n\nRetrieve the current running media sync job, if any. Returns the job details\n    or null when no job is active.',
      operationId: 'get_media_sync_current_media_sync_current_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/media/sync/status/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.get_media_sync_status_media_sync_status__job_id__getParams,
    response: {
      200: MediaModel.get_media_sync_status_media_sync_status__job_id__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Get media sync job status',
      description:
        '**Access:** Admin role required.\n\nGet status and results for the specified media sync job id. Returns 200 with\n    job details including results, or 404 if the job is not found.',
      operationId: 'get_media_sync_status_media_sync_status__job_id__get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
