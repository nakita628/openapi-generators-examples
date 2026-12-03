import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkspacesService.DescribeWorkspaceImagePermissions'),
    }),
  ),
  validator('json', DescribeWorkspaceImagePermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
