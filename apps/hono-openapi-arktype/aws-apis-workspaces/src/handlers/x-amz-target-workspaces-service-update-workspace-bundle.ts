import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceUnavailableExceptionSchema,
  UpdateWorkspaceBundleResultSchema,
  UpdateWorkspaceBundleRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceUpdateWorkspaceBundleHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle',
  describeRoute({
    operationId: 'UpdateWorkspaceBundle',
    description:
      "<p>Updates a WorkSpace bundle with a new image. For more information about updating WorkSpace bundles, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/update-custom-bundle.html\"> Update a Custom WorkSpaces Bundle</a>.</p> <important> <p>Existing WorkSpaces aren't automatically updated when you update the bundle that they're based on. To update existing WorkSpaces that are based on a bundle that you've updated, you must either rebuild the WorkSpaces or delete and recreate them.</p> </important>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateWorkspaceBundleResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ResourceUnavailableException',
        content: { 'application/json': { schema: resolver(ResourceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'OperationNotSupportedException',
        content: { 'application/json': { schema: resolver(OperationNotSupportedExceptionSchema) } },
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
      'x-amz-target': "'WorkspacesService.UpdateWorkspaceBundle'",
    }),
  ),
  validator('json', UpdateWorkspaceBundleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
