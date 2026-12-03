import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ListActionsResponseSchema,
  ListActionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListActionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListActions',
  describeRoute({
    operationId: 'ListActions',
    description: 'Lists the actions in your account and their properties.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListActionsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListActions'",
    }),
  ),
  validator('json', ListActionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
