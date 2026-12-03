import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  DescribeImagePermissionsResultSchema,
  DescribeImagePermissionsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions',
  describeRoute({
    operationId: 'DescribeImagePermissions',
    description:
      'Retrieves a list that describes the permissions for shared AWS account IDs on a private image that you own. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeImagePermissionsResultSchema) } },
      },
      '480': {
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DescribeImagePermissions'),
    }),
  ),
  validator('json', DescribeImagePermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
