import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnknownResourceFaultSchema,
  OperationNotPermittedFaultSchema,
  ListTagsForResourceOutputSchema,
  ListTagsForResourceInputSchema,
  LimitExceededFaultSchema,
} from '../components'

export const xAmzTargetSimpleWorkflowServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description: 'List tags for a given domain.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceOutputSchema) } },
      },
      '480': {
        description: 'UnknownResourceFault',
        content: { 'application/json': { schema: resolver(UnknownResourceFaultSchema) } },
      },
      '481': {
        description: 'LimitExceededFault',
        content: { 'application/json': { schema: resolver(LimitExceededFaultSchema) } },
      },
      '482': {
        description: 'OperationNotPermittedFault',
        content: { 'application/json': { schema: resolver(OperationNotPermittedFaultSchema) } },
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
      'x-amz-target': z.literal('SimpleWorkflowService.ListTagsForResource'),
    }),
  ),
  validator('json', ListTagsForResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
