import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeImageBuilders'",
    }),
  ),
  validator('json', DescribeImageBuildersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
