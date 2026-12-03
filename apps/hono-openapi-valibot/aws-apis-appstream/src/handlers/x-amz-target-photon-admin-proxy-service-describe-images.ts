import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  DescribeImagesResultSchema,
  DescribeImagesRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeImagesHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeImages',
  describeRoute({
    operationId: 'DescribeImages',
    description:
      'Retrieves a list that describes one or more specified images, if the image names or image ARNs are provided. Otherwise, all images in the account are described.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeImagesResultSchema) } },
      },
      '480': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DescribeImages'),
    }),
  ),
  validator('json', DescribeImagesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
