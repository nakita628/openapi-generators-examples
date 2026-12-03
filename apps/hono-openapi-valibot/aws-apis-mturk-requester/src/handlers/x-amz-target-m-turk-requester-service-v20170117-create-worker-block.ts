import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  CreateWorkerBlockResponseSchema,
  CreateWorkerBlockRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117CreateWorkerBlockHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock',
  describeRoute({
    operationId: 'CreateWorkerBlock',
    description:
      'The <code>CreateWorkerBlock</code> operation allows you to prevent a Worker from working on your HITs. For example, you can block a Worker who is producing poor quality work. You can block up to 100,000 Workers.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWorkerBlockResponseSchema) } },
      },
      '480': {
        description: 'ServiceFault',
        content: { 'application/json': { schema: resolver(ServiceFaultSchema) } },
      },
      '481': {
        description: 'RequestError',
        content: { 'application/json': { schema: resolver(RequestErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.CreateWorkerBlock'),
    }),
  ),
  validator('json', CreateWorkerBlockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
