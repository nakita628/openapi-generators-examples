import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ModifyWorkspaceAccessPropertiesResultSchema,
  ModifyWorkspaceAccessPropertiesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
  describeRoute({
    operationId: 'ModifyWorkspaceAccessProperties',
    description:
      'Specifies which devices and operating systems users can use to access their WorkSpaces. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html#control-device-access"> Control Device Access</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ModifyWorkspaceAccessPropertiesResultSchema) },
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
      'x-amz-target': "'WorkspacesService.ModifyWorkspaceAccessProperties'",
    }),
  ),
  validator('json', ModifyWorkspaceAccessPropertiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
