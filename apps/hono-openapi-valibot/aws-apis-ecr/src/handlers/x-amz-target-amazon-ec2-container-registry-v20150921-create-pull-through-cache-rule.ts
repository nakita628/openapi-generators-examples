import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
  CreatePullThroughCacheRuleResponseSchema,
  CreatePullThroughCacheRuleRequestSchema,
  PullThroughCacheRuleAlreadyExistsExceptionSchema,
  UnsupportedUpstreamRegistryExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921CreatePullThroughCacheRuleHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
    describeRoute({
      operationId: 'CreatePullThroughCacheRule',
      description:
        'Creates a pull through cache rule. A pull through cache rule provides a way to cache images from an external public registry in your Amazon ECR private registry.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreatePullThroughCacheRuleResponseSchema) },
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
          description: 'PullThroughCacheRuleAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(PullThroughCacheRuleAlreadyExistsExceptionSchema),
            },
          },
        },
        '484': {
          description: 'UnsupportedUpstreamRegistryException',
          content: {
            'application/json': { schema: resolver(UnsupportedUpstreamRegistryExceptionSchema) },
          },
        },
        '485': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
        ),
      }),
    ),
    validator('json', CreatePullThroughCacheRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
