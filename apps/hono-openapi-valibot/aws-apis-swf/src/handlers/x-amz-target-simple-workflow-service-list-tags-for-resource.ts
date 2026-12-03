import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SimpleWorkflowService.ListTagsForResource'),
    }),
  ),
  validator('json', ListTagsForResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
