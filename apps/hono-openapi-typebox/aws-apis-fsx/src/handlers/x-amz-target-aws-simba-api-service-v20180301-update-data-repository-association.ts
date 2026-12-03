import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  DataRepositoryAssociationNotFoundSchema,
  UpdateDataRepositoryAssociationResponseSchema,
  UpdateDataRepositoryAssociationRequestSchema,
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

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateDataRepositoryAssociationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation',
    describeRoute({
      operationId: 'UpdateDataRepositoryAssociation',
      description:
        'Updates the configuration of an existing data repository association on an Amazon FSx for Lustre file system. Data repository associations are supported for all file systems except for <code>Scratch_1</code> deployment type.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDataRepositoryAssociationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequest',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestSchema)) },
          },
        },
        '481': {
          description: 'IncompatibleParameterError',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncompatibleParameterErrorSchema)),
            },
          },
        },
        '482': {
          description: 'DataRepositoryAssociationNotFound',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DataRepositoryAssociationNotFoundSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceLimitExceeded',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceLimitExceededSchema)),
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
          'x-amz-target': Type.Literal(
            'AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateDataRepositoryAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
