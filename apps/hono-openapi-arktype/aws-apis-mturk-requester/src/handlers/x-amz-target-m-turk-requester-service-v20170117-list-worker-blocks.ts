import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MTurkRequesterServiceV20170117.ListWorkerBlocks'",
    }),
  ),
  validator('json', ListWorkerBlocksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
