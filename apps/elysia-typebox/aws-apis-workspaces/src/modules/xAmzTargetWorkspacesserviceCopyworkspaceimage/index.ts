import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CopyWorkspaceImageRequestSchema,
  CopyWorkspaceImageResultSchema,
  InvalidParameterValuesExceptionSchema,
  OperationNotSupportedExceptionSchema,
  RegionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  WorkspaceImageDescriptionSchema,
  WorkspaceImageIdSchema,
  WorkspaceImageNameSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceCopyworkspaceimageModel } from './model'

export const xAmzTargetWorkspacesserviceCopyworkspaceimage = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CopyWorkspaceImageRequest: CopyWorkspaceImageRequestSchema,
    CopyWorkspaceImageResult: CopyWorkspaceImageResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    Region: RegionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    WorkspaceImageDescription: WorkspaceImageDescriptionSchema,
    WorkspaceImageId: WorkspaceImageIdSchema,
    WorkspaceImageName: WorkspaceImageNameSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.CopyWorkspaceImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceCopyworkspaceimageModel.CopyWorkspaceImageHeaders,
    body: 'CopyWorkspaceImageRequest',
    response: {
      200: 'CopyWorkspaceImageResult',
      480: 'ResourceLimitExceededException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'ResourceUnavailableException',
      484: 'OperationNotSupportedException',
      485: 'AccessDeniedException',
      486: 'InvalidParameterValuesException',
    },
    detail: {
      tags: [],
      description:
        '<p>Copies the specified image from the specified Region to the current Region. For more information about copying images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/copy-custom-image.html"> Copy a Custom WorkSpaces Image</a>.</p> <p>In the China (Ningxia) Region, you can copy images only within the same Region.</p> <p>In Amazon Web Services GovCloud (US), to copy images to and from other Regions, contact Amazon Web Services Support.</p> <important> <p>Before copying a shared image, be sure to verify that it has been shared from the correct Amazon Web Services account. To determine if an image has been shared and to see the ID of the Amazon Web Services account that owns an image, use the <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html">DescribeWorkSpaceImages</a> and <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImagePermissions.html">DescribeWorkspaceImagePermissions</a> API operations. </p> </important>',
      operationId: 'CopyWorkspaceImage',
    },
  })
