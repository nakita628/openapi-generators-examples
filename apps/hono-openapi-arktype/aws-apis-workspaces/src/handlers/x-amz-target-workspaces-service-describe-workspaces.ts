import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'WorkspacesService.DescribeWorkspaces'",
    }),
  ),
  validator('json', DescribeWorkspacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
