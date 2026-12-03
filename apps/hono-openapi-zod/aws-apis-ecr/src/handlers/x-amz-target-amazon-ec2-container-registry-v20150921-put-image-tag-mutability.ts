import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  PutImageTagMutabilityResponseSchema,
  PutImageTagMutabilityRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921PutImageTagMutabilityHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability',
    describeRoute({
      operationId: 'PutImageTagMutability',
      description:
        'Updates the image tag mutability settings for the specified repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html">Image tag mutability</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutImageTagMutabilityResponseSchema) },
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
        'x-amz-target': z.literal('AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability'),
      }),
    ),
    validator('json', PutImageTagMutabilityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
