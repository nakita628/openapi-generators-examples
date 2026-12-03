import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.GetLineageGroupPolicy'),
    }),
  ),
  validator('json', GetLineageGroupPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
