import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  GetLifecyclePolicyPreviewResponseSchema,
  GetLifecyclePolicyPreviewRequestSchema,
  LifecyclePolicyPreviewNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetLifecyclePolicyPreviewHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview',
    describeRoute({
      operationId: 'GetLifecyclePolicyPreview',
      description:
        'Retrieves the results of the lifecycle policy preview request for the specified repository.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetLifecyclePolicyPreviewResponseSchema) },
          },
        },
        '480': {
          description: 'ServerException',
          content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'RepositoryNotFoundException',
          content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'LifecyclePolicyPreviewNotFoundException',
          content: {
            'application/json': { schema: resolver(LifecyclePolicyPreviewNotFoundExceptionSchema) },
          },
        },
      },
    }),
    validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'x-amz-target': "'AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview'",
      }),
    ),
    validator('json', GetLifecyclePolicyPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
