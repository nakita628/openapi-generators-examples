import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  DescribeStacksResultSchema,
  DescribeStacksRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeStacksHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeStacks',
  describeRoute({
    operationId: 'DescribeStacks',
    description:
      'Retrieves a list that describes one or more specified stacks, if the stack names are provided. Otherwise, all stacks in the account are described.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeStacksResultSchema) } },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DescribeStacks'),
    }),
  ),
  validator('json', DescribeStacksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
