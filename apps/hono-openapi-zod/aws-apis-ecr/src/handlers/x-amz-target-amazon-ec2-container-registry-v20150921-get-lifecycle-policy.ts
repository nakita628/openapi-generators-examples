import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy'),
      }),
    ),
    validator('json', GetLifecyclePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
