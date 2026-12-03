import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  InvalidTagParameterExceptionSchema,
  TooManyTagsExceptionSchema,
  TagResourceResponseSchema,
  TagResourceRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TagResourceResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'InvalidTagParameterException',
        content: { 'application/json': { schema: resolver(InvalidTagParameterExceptionSchema) } },
      },
      '482': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '483': {
        description: 'RepositoryNotFoundException',
        content: { 'application/json': { schema: resolver(RepositoryNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ServerException',
        content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonEC2ContainerRegistry_V20150921.TagResource'),
    }),
  ),
  validator('json', TagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
