import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ListModelCardVersionsResponseSchema,
  ListModelCardVersionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelCardVersionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelCardVersions',
  describeRoute({
    operationId: 'ListModelCardVersions',
    description: 'List existing versions of an Amazon SageMaker Model Card.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListModelCardVersionsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListModelCardVersions'",
    }),
  ),
  validator('json', ListModelCardVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
