import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  ResourceUnavailableExceptionSchema,
  OperationInProgressExceptionSchema,
  ModifyWorkspacePropertiesResultSchema,
  ModifyWorkspacePropertiesRequestSchema,
  UnsupportedWorkspaceConfigurationExceptionSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceModifyWorkspacePropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties',
  describeRoute({
    operationId: 'ModifyWorkspaceProperties',
    description:
      '<p>Modifies the specified WorkSpace properties. For important information about how to modify the size of the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html"> Modify a WorkSpace</a>. </p> <note> <p>The <code>MANUAL</code> running mode value is only supported by Amazon WorkSpaces Core. Contact your account team to be allow-listed to use this value. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ModifyWorkspacePropertiesResultSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidResourceStateException',
        content: { 'application/json': { schema: resolver(InvalidResourceStateExceptionSchema) } },
      },
      '482': {
        description: 'OperationInProgressException',
        content: { 'application/json': { schema: resolver(OperationInProgressExceptionSchema) } },
      },
      '483': {
        description: 'UnsupportedWorkspaceConfigurationException',
        content: {
          'application/json': {
            schema: resolver(UnsupportedWorkspaceConfigurationExceptionSchema),
          },
        },
      },
      '484': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '486': {
        description: 'ResourceUnavailableException',
        content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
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
      'x-amz-target': "'WorkspacesService.ModifyWorkspaceProperties'",
    }),
  ),
  validator('json', ModifyWorkspacePropertiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
