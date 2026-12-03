import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.GetLineageGroupPolicy'",
    }),
  ),
  validator('json', GetLineageGroupPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
