import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateUpdatedWorkspaceImageRequestSchema,
  CreateUpdatedWorkspaceImageResultSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  WorkspaceImageDescriptionSchema,
  WorkspaceImageIdSchema,
  WorkspaceImageNameSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceCreateupdatedworkspaceimageModel } from './model'

export const xAmzTargetWorkspacesserviceCreateupdatedworkspaceimage = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateUpdatedWorkspaceImageRequest: CreateUpdatedWorkspaceImageRequestSchema,
    CreateUpdatedWorkspaceImageResult: CreateUpdatedWorkspaceImageResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    WorkspaceImageDescription: WorkspaceImageDescriptionSchema,
    WorkspaceImageId: WorkspaceImageIdSchema,
    WorkspaceImageName: WorkspaceImageNameSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkspacesserviceCreateupdatedworkspaceimageModel.CreateUpdatedWorkspaceImageHeaders,
    body: 'CreateUpdatedWorkspaceImageRequest',
    response: {
      200: 'CreateUpdatedWorkspaceImageResult',
      480: 'ResourceLimitExceededException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'OperationNotSupportedException',
      484: 'InvalidResourceStateException',
      485: 'AccessDeniedException',
      486: 'InvalidParameterValuesException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new updated WorkSpace image based on the specified source image. The new updated WorkSpace image has the latest drivers and other updates required by the Amazon WorkSpaces components.</p> <p>To determine which WorkSpace images need to be updated with the latest Amazon WorkSpaces requirements, use <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html"> DescribeWorkspaceImages</a>.</p> <note> <ul> <li> <p>Only Windows 10, Windows Server 2016, and Windows Server 2019 WorkSpace images can be programmatically updated at this time.</p> </li> <li> <p>Microsoft Windows updates and other application updates are not included in the update process.</p> </li> <li> <p>The source WorkSpace image is not deleted. You can delete the source image after you\'ve verified your new updated image and created a new bundle. </p> </li> </ul> </note>',
      operationId: 'CreateUpdatedWorkspaceImage',
    },
  })
