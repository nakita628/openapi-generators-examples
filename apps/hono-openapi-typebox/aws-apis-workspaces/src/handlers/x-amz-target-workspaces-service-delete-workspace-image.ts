import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ResourceAssociatedExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidResourceStateExceptionSchema,
  DeleteWorkspaceImageResultSchema,
  DeleteWorkspaceImageRequestSchema,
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
            schema: resolver(toStandardSchemaV1(DeleteWorkspaceImageResultSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceAssociatedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceAssociatedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidResourceStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidResourceStateExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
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
        'x-amz-target': Type.Literal('WorkspacesService.DeleteWorkspaceImage'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteWorkspaceImageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
