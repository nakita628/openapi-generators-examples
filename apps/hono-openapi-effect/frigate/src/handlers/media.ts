import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, MediaSyncBodySchema } from '../components'

export const mediaHandler = new Hono()
  .post(
    '/media/sync',
    describeRoute({
      tags: ['App'],
      summary: 'Start media sync job',
      description:
        '**Access:** Admin role required.\n\nStart an asynchronous media sync job to find and (optionally) remove orphaned media files.\n    Returns 202 with job details when queued, or 409 if a job is already running.',
      operationId: 'sync_media_media_sync_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(MediaSyncBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/sync/current',
    describeRoute({
      tags: ['App'],
      summary: 'Get current media sync job',
      description:
        '**Access:** Admin role required.\n\nRetrieve the current running media sync job, if any. Returns the job details\n    or null when no job is active.',
      operationId: 'get_media_sync_current_media_sync_current_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/sync/status/:job_id',
    describeRoute({
      tags: ['App'],
      summary: 'Get media sync job status',
      description:
        '**Access:** Admin role required.\n\nGet status and results for the specified media sync job id. Returns 200 with\n    job details including results, or 404 if the job is not found.',
      operationId: 'get_media_sync_status_media_sync_status__job_id__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
