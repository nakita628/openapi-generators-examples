import { Elysia } from 'elysia'
import {
  ExportJobModelSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    ExportJobModel: ExportJobModelSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/jobs/export', () => { throw new Error('Not implemented') }, {
    response: { 200: JobsModel.get_active_export_jobs_jobs_export_getResponse200 },
    detail: {
      tags: ['Export'],
      summary: 'Get active export jobs',
      description: '**Access:** Any authenticated user.\n\nGets queued and running export jobs.',
      operationId: 'get_active_export_jobs_jobs_export_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/jobs/export/:export_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.get_export_job_status_jobs_export__export_id__getParams,
    response: { 200: 'ExportJobModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Get export job status',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets queued, running, or completed status for a specific export job.',
      operationId: 'get_export_job_status_jobs_export__export_id__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
