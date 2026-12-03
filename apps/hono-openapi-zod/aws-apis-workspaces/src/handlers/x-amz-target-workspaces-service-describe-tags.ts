import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  DescribeTagsResultSchema,
  DescribeTagsRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeTagsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeTags',
  describeRoute({
    operationId: 'DescribeTags',
    description: 'Describes the specified tags for the specified WorkSpaces resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTagsResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkspacesService.DescribeTags'),
    }),
  ),
  validator('json', DescribeTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
