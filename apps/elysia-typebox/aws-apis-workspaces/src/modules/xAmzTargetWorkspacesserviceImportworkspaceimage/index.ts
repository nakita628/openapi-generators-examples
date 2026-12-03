import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ApplicationSchema,
  ApplicationListSchema,
  Ec2ImageIdSchema,
  ImportWorkspaceImageRequestSchema,
  ImportWorkspaceImageResultSchema,
  InvalidParameterValuesExceptionSchema,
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
  WorkspaceImageIngestionProcessSchema,
  WorkspaceImageNameSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceImportworkspaceimageModel } from './model'

export const xAmzTargetWorkspacesserviceImportworkspaceimage = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Application: ApplicationSchema,
    ApplicationList: ApplicationListSchema,
    Ec2ImageId: Ec2ImageIdSchema,
    ImportWorkspaceImageRequest: ImportWorkspaceImageRequestSchema,
    ImportWorkspaceImageResult: ImportWorkspaceImageResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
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
    WorkspaceImageIngestionProcess: WorkspaceImageIngestionProcessSchema,
    WorkspaceImageName: WorkspaceImageNameSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.ImportWorkspaceImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceImportworkspaceimageModel.ImportWorkspaceImageHeaders,
    body: 'ImportWorkspaceImageRequest',
    response: {
      200: 'ImportWorkspaceImageResult',
      480: 'ResourceLimitExceededException',
      481: 'ResourceAlreadyExistsException',
      482: 'ResourceNotFoundException',
      483: 'OperationNotSupportedException',
      484: 'AccessDeniedException',
      485: 'InvalidParameterValuesException',
    },
    detail: {
      tags: [],
      description:
        'Imports the specified Windows 10 Bring Your Own License (BYOL) image into Amazon WorkSpaces. The image must be an already licensed Amazon EC2 image that is in your Amazon Web Services account, and you must own the image. For more information about creating BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html"> Bring Your Own Windows Desktop Licenses</a>.',
      operationId: 'ImportWorkspaceImage',
    },
  })
