import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProvisioningJobCompletionSchema, ProvisioningJobInfoSchema } from '../components'

export const provisioningjobsHandler = new Hono().get(
  '/provisioningjobs/:jobId',
  describeRoute({
    description:
      'Provisioning failures may occur. Contact support in the event of a failure or wait for error resolution.<br />\r\nDo NOT retry provisioning until the job reports finished or cancelled.',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProvisioningJobInfoSchema)),
          },
        },
        description: 'Success',
      },
      '201': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProvisioningJobCompletionSchema)),
          },
        },
        description: 'Success',
        headers: {
          Location: {
            description: 'The location of the created resource.',
            schema: { type: 'string' },
          },
        },
      },
    },
    summary: 'Detail of a provisioning job',
    tags: ['Provisioning jobs'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
