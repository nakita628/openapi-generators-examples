import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListArtifacts'",
    }),
  ),
  validator('json', ListArtifactsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
