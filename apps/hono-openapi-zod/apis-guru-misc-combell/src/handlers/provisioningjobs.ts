import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProvisioningJobCompletionSchema, ProvisioningJobInfoSchema } from '../components'

export const provisioningjobsHandler = new Hono().get(
  '/provisioningjobs/:jobId',
  describeRoute({
    description:
      'Provisioning failures may occur. Contact support in the event of a failure or wait for error resolution.<br />\r\nDo NOT retry provisioning until the job reports finished or cancelled.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ProvisioningJobInfoSchema) } },
        description: 'Success',
      },
      '201': {
        content: { 'application/json': { schema: resolver(ProvisioningJobCompletionSchema) } },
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
  validator('param', z.object({ jobId: z.string() })),
  validator('query', z.object({ job_id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
