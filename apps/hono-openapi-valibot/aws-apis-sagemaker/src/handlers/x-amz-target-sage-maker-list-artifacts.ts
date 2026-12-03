import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ListArtifactsResponseSchema,
  ListArtifactsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListArtifactsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListArtifacts',
  describeRoute({
    operationId: 'ListArtifacts',
    description: 'Lists the artifacts in your account and their properties.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListArtifactsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': v.literal('SageMaker.ListArtifacts'),
    }),
  ),
  validator('json', ListArtifactsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
