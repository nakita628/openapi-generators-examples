import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  ListWorkerBlocksResponseSchema,
  ListWorkerBlocksRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
  describeRoute({
    operationId: 'ListWorkerBlocks',
    description:
      'The <code>ListWorkersBlocks</code> operation retrieves a list of Workers who are blocked from working on your HITs.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWorkerBlocksResponseSchema) } },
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('MTurkRequesterServiceV20170117.ListWorkerBlocks'),
    }),
  ),
  validator('json', ListWorkerBlocksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
