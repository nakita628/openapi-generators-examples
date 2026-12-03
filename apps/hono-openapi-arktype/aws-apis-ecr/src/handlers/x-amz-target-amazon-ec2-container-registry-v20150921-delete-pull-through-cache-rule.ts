import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
  DeletePullThroughCacheRuleResponseSchema,
  DeletePullThroughCacheRuleRequestSchema,
  PullThroughCacheRuleNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DeletePullThroughCacheRuleHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule',
    describeRoute({
      operationId: 'DeletePullThroughCacheRule',
      description: 'Deletes a pull through cache rule.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeletePullThroughCacheRuleResponseSchema) },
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
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'PullThroughCacheRuleNotFoundException',
          content: {
            'application/json': { schema: resolver(PullThroughCacheRuleNotFoundExceptionSchema) },
          },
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
        'x-amz-target': "'AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule'",
      }),
    ),
    validator('json', DeletePullThroughCacheRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
