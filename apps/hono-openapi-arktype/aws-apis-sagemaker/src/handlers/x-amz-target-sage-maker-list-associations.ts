import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ListAssociationsResponseSchema,
  ListAssociationsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAssociations',
  describeRoute({
    operationId: 'ListAssociations',
    description: 'Lists the associations in your account and their properties.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAssociationsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListAssociations'",
    }),
  ),
  validator('json', ListAssociationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
