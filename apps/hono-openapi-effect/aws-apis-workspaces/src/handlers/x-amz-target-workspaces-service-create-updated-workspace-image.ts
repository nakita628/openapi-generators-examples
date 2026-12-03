import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateUpdatedWorkspaceImageResultSchema,
  CreateUpdatedWorkspaceImageRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateUpdatedWorkspaceImage',
  describeRoute({
    operationId: 'CreateUpdatedWorkspaceImage',
    description:
      '<p>Creates a new updated WorkSpace image based on the specified source image. The new updated WorkSpace image has the latest drivers and other updates required by the Amazon WorkSpaces components.</p> <p>To determine which WorkSpace images need to be updated with the latest Amazon WorkSpaces requirements, use <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html"> DescribeWorkspaceImages</a>.</p> <note> <ul> <li> <p>Only Windows 10, Windows Server 2016, and Windows Server 2019 WorkSpace images can be programmatically updated at this time.</p> </li> <li> <p>Microsoft Windows updates and other application updates are not included in the update process.</p> </li> <li> <p>The source WorkSpace image is not deleted. You can delete the source image after you\'ve verified your new updated image and created a new bundle. </p> </li> </ul> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateUpdatedWorkspaceImageResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OperationNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationNotSupportedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidResourceStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValuesExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('WorkspacesService.CreateUpdatedWorkspaceImage'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateUpdatedWorkspaceImageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
