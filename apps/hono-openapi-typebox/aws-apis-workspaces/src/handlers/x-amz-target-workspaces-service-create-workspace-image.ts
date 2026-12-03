import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateWorkspaceImageResultSchema,
  CreateWorkspaceImageRequestSchema,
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

export const xAmzTargetWorkspacesServiceCreateWorkspaceImageHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateWorkspaceImage',
  describeRoute({
    operationId: 'CreateWorkspaceImage',
    description: 'Creates a new WorkSpace image from an existing WorkSpace.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateWorkspaceImageResultSchema)),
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
        description: 'OperationNotSupportedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationNotSupportedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidResourceStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidResourceStateExceptionSchema)),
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
        'x-amz-target': Type.Literal('WorkspacesService.CreateWorkspaceImage'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateWorkspaceImageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
