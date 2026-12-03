import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ jobId: v.string() })),
  validator(
    'query',
    v.object({
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
