import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ListImageVersionsResponseSchema,
  ListImageVersionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListImageVersionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListImageVersions',
  describeRoute({
    operationId: 'ListImageVersions',
    description:
      'Lists the versions of a specified image and their properties. The list can be filtered by creation time or modified time.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListImageVersionsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListImageVersions'",
    }),
  ),
  validator('json', ListImageVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
