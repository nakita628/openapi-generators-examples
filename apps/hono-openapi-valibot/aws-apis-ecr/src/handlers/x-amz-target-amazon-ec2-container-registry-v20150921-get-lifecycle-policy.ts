import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  LifecyclePolicyNotFoundExceptionSchema,
  GetLifecyclePolicyResponseSchema,
  GetLifecyclePolicyRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921GetLifecyclePolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy',
    describeRoute({
      operationId: 'GetLifecyclePolicy',
      description: 'Retrieves the lifecycle policy for the specified repository.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetLifecyclePolicyResponseSchema) } },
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
          description: 'LifecyclePolicyNotFoundException',
          content: {
            'application/json': { schema: resolver(LifecyclePolicyNotFoundExceptionSchema) },
          },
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
        'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy'),
      }),
    ),
    validator('json', GetLifecyclePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
