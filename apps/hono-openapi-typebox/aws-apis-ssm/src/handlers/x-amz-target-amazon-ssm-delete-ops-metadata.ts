import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  DeleteOpsMetadataResultSchema,
  DeleteOpsMetadataRequestSchema,
  OpsMetadataNotFoundExceptionSchema,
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

export const xAmzTargetAmazonSsmDeleteOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteOpsMetadata',
  describeRoute({
    operationId: 'DeleteOpsMetadata',
    description: 'Delete OpsMetadata related to an application.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteOpsMetadataResultSchema)),
          },
        },
      },
      '480': {
        description: 'OpsMetadataNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsMetadataNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OpsMetadataInvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsMetadataInvalidArgumentExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Type.Literal('AmazonSSM.DeleteOpsMetadata'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteOpsMetadataRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
