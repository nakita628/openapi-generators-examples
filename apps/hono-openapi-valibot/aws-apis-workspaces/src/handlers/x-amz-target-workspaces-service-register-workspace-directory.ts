import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  RegisterWorkspaceDirectoryResultSchema,
  RegisterWorkspaceDirectoryRequestSchema,
  WorkspacesDefaultRoleNotFoundExceptionSchema,
  UnsupportedNetworkConfigurationExceptionSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory',
  describeRoute({
    operationId: 'RegisterWorkspaceDirectory',
    description:
      'Registers the specified directory. This operation is asynchronous and returns before the WorkSpace directory is registered. If this is the first time you are registering a directory, you will need to create the workspaces_DefaultRole role before you can register a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-access-control.html#create-default-role"> Creating the workspaces_DefaultRole Role</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RegisterWorkspaceDirectoryResultSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ResourceLimitExceededException',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'WorkspacesDefaultRoleNotFoundException',
        content: {
          'application/json': { schema: resolver(WorkspacesDefaultRoleNotFoundExceptionSchema) },
        },
      },
      '485': {
        description: 'InvalidResourceStateException',
        content: { 'application/json': { schema: resolver(InvalidResourceStateExceptionSchema) } },
      },
      '486': {
        description: 'UnsupportedNetworkConfigurationException',
        content: {
          'application/json': { schema: resolver(UnsupportedNetworkConfigurationExceptionSchema) },
        },
      },
      '487': {
        description: 'OperationNotSupportedException',
        content: { 'application/json': { schema: resolver(OperationNotSupportedExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkspacesService.RegisterWorkspaceDirectory'),
    }),
  ),
  validator('json', RegisterWorkspaceDirectoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
