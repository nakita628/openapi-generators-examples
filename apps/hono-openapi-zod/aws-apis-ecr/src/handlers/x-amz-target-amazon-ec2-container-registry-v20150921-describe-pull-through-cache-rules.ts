import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
  PullThroughCacheRuleNotFoundExceptionSchema,
  DescribePullThroughCacheRulesResponseSchema,
  DescribePullThroughCacheRulesRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921DescribePullThroughCacheRulesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
    describeRoute({
      operationId: 'DescribePullThroughCacheRules',
      description: 'Returns the pull through cache rules for a registry.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribePullThroughCacheRulesResponseSchema) },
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
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules',
        ),
      }),
    ),
    validator('json', DescribePullThroughCacheRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
