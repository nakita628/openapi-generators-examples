import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  ListHubContentVersionsResponseSchema,
  ListHubContentVersionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListHubContentVersionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHubContentVersions',
  describeRoute({
    operationId: 'ListHubContentVersions',
    description:
      '<p>List hub content versions.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListHubContentVersionsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListHubContentVersions'",
    }),
  ),
  validator('json', ListHubContentVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
