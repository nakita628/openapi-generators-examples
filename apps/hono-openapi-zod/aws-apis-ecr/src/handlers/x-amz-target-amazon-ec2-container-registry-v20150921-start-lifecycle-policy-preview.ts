import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  LifecyclePolicyNotFoundExceptionSchema,
  StartLifecyclePolicyPreviewResponseSchema,
  StartLifecyclePolicyPreviewRequestSchema,
  LifecyclePolicyPreviewInProgressExceptionSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921StartLifecyclePolicyPreviewHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
    describeRoute({
      operationId: 'StartLifecyclePolicyPreview',
      description:
        'Starts a preview of a lifecycle policy for the specified repository. This allows you to see the results before associating the lifecycle policy with the repository.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StartLifecyclePolicyPreviewResponseSchema) },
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
          description: 'LifecyclePolicyNotFoundException',
          content: {
            'application/json': { schema: resolver(LifecyclePolicyNotFoundExceptionSchema) },
          },
        },
        '484': {
          description: 'LifecyclePolicyPreviewInProgressException',
          content: {
            'application/json': {
              schema: resolver(LifecyclePolicyPreviewInProgressExceptionSchema),
            },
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
        'x-amz-target': z.literal(
          'AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
        ),
      }),
    ),
    validator('json', StartLifecyclePolicyPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
