import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  DescribeImageBuildersResultSchema,
  DescribeImageBuildersRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeImageBuildersHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
  describeRoute({
    operationId: 'DescribeImageBuilders',
    description:
      'Retrieves a list that describes one or more specified image builders, if the image builder names are provided. Otherwise, all image builders in the account are described.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeImageBuildersResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DescribeImageBuilders'),
    }),
  ),
  validator('json', DescribeImageBuildersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
