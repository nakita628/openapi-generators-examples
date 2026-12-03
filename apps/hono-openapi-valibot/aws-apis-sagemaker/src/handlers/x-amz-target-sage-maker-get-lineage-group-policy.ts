import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  GetLineageGroupPolicyResponseSchema,
  GetLineageGroupPolicyRequestSchema,
} from '../components'

export const xAmzTargetSageMakerGetLineageGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetLineageGroupPolicy',
  describeRoute({
    operationId: 'GetLineageGroupPolicy',
    description: 'The resource policy for the lineage group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetLineageGroupPolicyResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': v.literal('SageMaker.GetLineageGroupPolicy'),
    }),
  ),
  validator('json', GetLineageGroupPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
