import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InternalExceptionSchema,
  ListTargetsByRuleResponseSchema,
  ListTargetsByRuleRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsListTargetsByRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListTargetsByRule',
  describeRoute({
    operationId: 'ListTargetsByRule',
    description: 'Lists the targets assigned to the specified rule.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTargetsByRuleResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSEvents.ListTargetsByRule'),
    }),
  ),
  validator('json', ListTargetsByRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
