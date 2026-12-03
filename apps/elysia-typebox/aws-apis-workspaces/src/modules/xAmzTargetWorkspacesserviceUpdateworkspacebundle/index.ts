import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BundleIdSchema,
  InvalidParameterValuesExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  UpdateWorkspaceBundleRequestSchema,
  UpdateWorkspaceBundleResultSchema,
  WorkspaceImageIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceUpdateworkspacebundleModel } from './model'

export const xAmzTargetWorkspacesserviceUpdateworkspacebundle = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BundleId: BundleIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    UpdateWorkspaceBundleRequest: UpdateWorkspaceBundleRequestSchema,
    UpdateWorkspaceBundleResult: UpdateWorkspaceBundleResultSchema,
    WorkspaceImageId: WorkspaceImageIdSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceUpdateworkspacebundleModel.UpdateWorkspaceBundleHeaders,
    body: 'UpdateWorkspaceBundleRequest',
    response: {
      200: 'UpdateWorkspaceBundleResult',
      480: 'AccessDeniedException',
      481: 'InvalidParameterValuesException',
      482: 'ResourceNotFoundException',
      483: 'ResourceUnavailableException',
      484: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description:
        "<p>Updates a WorkSpace bundle with a new image. For more information about updating WorkSpace bundles, see <a href=\"https://docs.aws.amazon.com/workspaces/latest/adminguide/update-custom-bundle.html\"> Update a Custom WorkSpaces Bundle</a>.</p> <important> <p>Existing WorkSpaces aren't automatically updated when you update the bundle that they're based on. To update existing WorkSpaces that are based on a bundle that you've updated, you must either rebuild the WorkSpaces or delete and recreate them.</p> </important>",
      operationId: 'UpdateWorkspaceBundle',
    },
  })
