import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MTurkRequesterServiceV20170117.CreateWorkerBlock'),
    }),
  ),
  validator('json', CreateWorkerBlockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
