import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  ListTagsForResourceResponseSchema,
  ListTagsForResourceRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921ListTagsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListTagsForResource',
    describeRoute({
      operationId: 'ListTagsForResource',
      description: 'List the tags for an Amazon ECR resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'RepositoryNotFoundException',
          content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ServerException',
          content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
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
        'x-amz-target': "'AmazonEC2ContainerRegistry_V20150921.ListTagsForResource'",
      }),
    ),
    validator('json', ListTagsForResourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
