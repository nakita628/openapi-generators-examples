import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  DescribeWorkspaceImagePermissionsResultSchema,
  DescribeWorkspaceImagePermissionsRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions',
  describeRoute({
    operationId: 'DescribeWorkspaceImagePermissions',
    description:
      'Describes the permissions that the owner of an image has granted to other Amazon Web Services accounts for an image.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeWorkspaceImagePermissionsResultSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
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
      'x-amz-target': "'WorkspacesService.DescribeWorkspaceImagePermissions'",
    }),
  ),
  validator('json', DescribeWorkspaceImagePermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
