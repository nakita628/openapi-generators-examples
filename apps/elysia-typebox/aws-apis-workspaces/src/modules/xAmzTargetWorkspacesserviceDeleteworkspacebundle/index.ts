import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BundleIdSchema,
  DeleteWorkspaceBundleRequestSchema,
  DeleteWorkspaceBundleResultSchema,
  InvalidParameterValuesExceptionSchema,
  ResourceAssociatedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDeleteworkspacebundleModel } from './model'

export const xAmzTargetWorkspacesserviceDeleteworkspacebundle = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BundleId: BundleIdSchema,
    DeleteWorkspaceBundleRequest: DeleteWorkspaceBundleRequestSchema,
    DeleteWorkspaceBundleResult: DeleteWorkspaceBundleResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ResourceAssociatedException: ResourceAssociatedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDeleteworkspacebundleModel.DeleteWorkspaceBundleHeaders,
    body: 'DeleteWorkspaceBundleRequest',
    response: {
      200: 'DeleteWorkspaceBundleResult',
      480: 'InvalidParameterValuesException',
      481: 'ResourceNotFoundException',
      482: 'ResourceAssociatedException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified WorkSpace bundle. For more information about deleting WorkSpace bundles, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/delete_bundle.html"> Delete a Custom WorkSpaces Bundle or Image</a>.',
      operationId: 'DeleteWorkspaceBundle',
    },
  })
