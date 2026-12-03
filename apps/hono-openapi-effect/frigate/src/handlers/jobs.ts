import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ExportJobModelSchema, HTTPValidationErrorSchema } from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs/export',
    describeRoute({
      tags: ['Export'],
      summary: 'Get active export jobs',
      description: '**Access:** Any authenticated user.\n\nGets queued and running export jobs.',
      operationId: 'get_active_export_jobs_jobs_export_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ExportJobModelSchema))),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/export/:export_id',
    describeRoute({
      tags: ['Export'],
      summary: 'Get export job status',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets queued, running, or completed status for a specific export job.',
      operationId: 'get_export_job_status_jobs_export__export_id__get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExportJobModelSchema)),
            },
          },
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
      security: [{ frigateUserAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ export_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
