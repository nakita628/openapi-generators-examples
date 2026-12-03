import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  CopyWorkspaceImageResultSchema,
  CopyWorkspaceImageRequestSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceUnavailableExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetWorkspacesServiceCopyWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CopyWorkspaceImage',
  describeRoute({
    operationId: 'CopyWorkspaceImage',
    description:
      '<p>Copies the specified image from the specified Region to the current Region. For more information about copying images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/copy-custom-image.html"> Copy a Custom WorkSpaces Image</a>.</p> <p>In the China (Ningxia) Region, you can copy images only within the same Region.</p> <p>In Amazon Web Services GovCloud (US), to copy images to and from other Regions, contact Amazon Web Services Support.</p> <important> <p>Before copying a shared image, be sure to verify that it has been shared from the correct Amazon Web Services account. To determine if an image has been shared and to see the ID of the Amazon Web Services account that owns an image, use the <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImages.html">DescribeWorkSpaceImages</a> and <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceImagePermissions.html">DescribeWorkspaceImagePermissions</a> API operations. </p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CopyWorkspaceImageResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OperationNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotSupportedExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '486': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValuesExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('WorkspacesService.CopyWorkspaceImage'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CopyWorkspaceImageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
