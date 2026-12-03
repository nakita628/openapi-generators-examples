import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceAssociatedExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidResourceStateExceptionSchema,
  DeleteWorkspaceImageResultSchema,
  DeleteWorkspaceImageRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDeleteWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceImage',
  describeRoute({
    operationId: 'DeleteWorkspaceImage',
    description:
      'Deletes the specified image from your account. To delete an image, you must first delete any bundles that are associated with the image and unshare the image if it is shared with other accounts. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteWorkspaceImageResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceAssociatedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAssociatedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidResourceStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkspacesService.DeleteWorkspaceImage'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteWorkspaceImageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
