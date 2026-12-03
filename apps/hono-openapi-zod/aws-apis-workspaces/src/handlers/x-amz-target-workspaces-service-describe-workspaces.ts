import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValuesExceptionSchema,
  ResourceUnavailableExceptionSchema,
  DescribeWorkspacesResultSchema,
  DescribeWorkspacesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaces',
  describeRoute({
    operationId: 'DescribeWorkspaces',
    description:
      '<p>Describes the specified WorkSpaces.</p> <p>You can filter the results by using the bundle identifier, directory identifier, or owner, but you can specify only one filter at a time.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeWorkspacesResultSchema) } },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceUnavailableException',
        content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaces'),
    }),
  ),
  validator('json', DescribeWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
