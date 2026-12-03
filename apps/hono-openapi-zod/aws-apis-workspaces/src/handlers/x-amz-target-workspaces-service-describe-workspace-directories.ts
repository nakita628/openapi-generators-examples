import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValuesExceptionSchema,
  DescribeWorkspaceDirectoriesResultSchema,
  DescribeWorkspaceDirectoriesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceDirectories',
  describeRoute({
    operationId: 'DescribeWorkspaceDirectories',
    description: 'Describes the available directories that are registered with Amazon WorkSpaces.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeWorkspaceDirectoriesResultSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
    },
  }),
  validator('query', z.object({ NextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaceDirectories'),
    }),
  ),
  validator('json', DescribeWorkspaceDirectoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
