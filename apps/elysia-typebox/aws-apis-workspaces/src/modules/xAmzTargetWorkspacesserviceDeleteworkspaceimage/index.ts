import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteWorkspaceImageRequestSchema,
  DeleteWorkspaceImageResultSchema,
  InvalidResourceStateExceptionSchema,
  ResourceAssociatedExceptionSchema,
  WorkspaceImageIdSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDeleteworkspaceimageModel } from './model'

export const xAmzTargetWorkspacesserviceDeleteworkspaceimage = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteWorkspaceImageRequest: DeleteWorkspaceImageRequestSchema,
    DeleteWorkspaceImageResult: DeleteWorkspaceImageResultSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    ResourceAssociatedException: ResourceAssociatedExceptionSchema,
    WorkspaceImageId: WorkspaceImageIdSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDeleteworkspaceimageModel.DeleteWorkspaceImageHeaders,
    body: 'DeleteWorkspaceImageRequest',
    response: {
      200: 'DeleteWorkspaceImageResult',
      480: 'ResourceAssociatedException',
      481: 'InvalidResourceStateException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified image from your account. To delete an image, you must first delete any bundles that are associated with the image and unshare the image if it is shared with other accounts. ',
      operationId: 'DeleteWorkspaceImage',
    },
  })
