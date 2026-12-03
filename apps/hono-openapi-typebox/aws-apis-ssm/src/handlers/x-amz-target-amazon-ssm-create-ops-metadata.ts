import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  CreateOpsMetadataResultSchema,
  CreateOpsMetadataRequestSchema,
  OpsMetadataAlreadyExistsExceptionSchema,
  OpsMetadataTooManyUpdatesExceptionSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  OpsMetadataLimitExceededExceptionSchema,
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

export const xAmzTargetAmazonSsmCreateOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateOpsMetadata',
  describeRoute({
    operationId: 'CreateOpsMetadata',
    description:
      'If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateOpsMetadataResultSchema)),
          },
        },
      },
      '480': {
        description: 'OpsMetadataAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsMetadataAlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OpsMetadataTooManyUpdatesException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsMetadataTooManyUpdatesExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OpsMetadataInvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsMetadataInvalidArgumentExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OpsMetadataLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsMetadataLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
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
        'x-amz-target': Type.Literal('AmazonSSM.CreateOpsMetadata'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateOpsMetadataRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
