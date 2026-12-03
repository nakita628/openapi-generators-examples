import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, JobsSchema, IntercomVersionSchema } from '../components'

export const jobsHandler = new Hono().get(
  '/jobs/status/:job_id',
  describeRoute({
    summary: 'Retrieve job status',
    tags: ['Jobs'],
    operationId: 'jobsStatus',
    description:
      'Retrieve the status of job execution.\n\n`resource_id` and `resource_url` are returned only once `status` is `success`. While the job is `pending` or `failed` both keys are left out of the response rather than returned as `null`.\n\nRequires the `read_jobs` OAuth scope.\n',
    responses: {
      '200': {
        description: 'Job execution status',
        content: {
          'application/json': {
            examples: {
              'job status retrieved': {
                value: {
                  type: 'job',
                  id: '2',
                  url: 'https://api.intercom.io/jobs/status/2',
                  status: 'success',
                  resource_type: 'ticket',
                  resource_id: '20',
                  resource_url: 'https://api.intercom.io/tickets/20',
                },
              },
              'job still pending': {
                value: {
                  type: 'job',
                  id: '2',
                  url: 'https://api.intercom.io/jobs/status/2',
                  status: 'pending',
                  resource_type: 'ticket',
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(JobsSchema)),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            examples: {
              Unauthorized: {
                value: {
                  type: 'error.list',
                  request_id: '2c8a20ee-ed09-42c0-a31d-a1b4f5d2742d',
                  errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                },
              },
              'Token lacks required scope': {
                value: {
                  type: 'error.list',
                  request_id: 'ad9c4f05-6e31-4b7a-82d6-15c0e934b7f8',
                  errors: [
                    { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                  ],
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
          },
        },
      },
      '404': {
        description: 'Job not found',
        content: {
          'application/json': {
            examples: {
              'Job not found': {
                value: {
                  type: 'error.list',
                  request_id: '123e4567-e89b-12d3-a456-426614174000',
                  errors: [{ code: 'job_not_found', message: 'Job Not Found' }],
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
          },
        },
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String }))),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
