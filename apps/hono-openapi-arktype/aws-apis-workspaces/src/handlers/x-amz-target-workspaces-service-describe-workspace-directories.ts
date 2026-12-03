import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'NextToken?': 'string' })),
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
      'x-amz-target': "'WorkspacesService.DescribeWorkspaceDirectories'",
    }),
  ),
  validator('json', DescribeWorkspaceDirectoriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
