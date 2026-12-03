import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DescribeAppBlocksResultSchema,
  DescribeAppBlocksRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeAppBlocksHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks',
  describeRoute({
    operationId: 'DescribeAppBlocks',
    description: 'Retrieves a list that describes one or more app blocks.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAppBlocksResultSchema) } },
      },
      '480': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DescribeAppBlocks'),
    }),
  ),
  validator('json', DescribeAppBlocksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
