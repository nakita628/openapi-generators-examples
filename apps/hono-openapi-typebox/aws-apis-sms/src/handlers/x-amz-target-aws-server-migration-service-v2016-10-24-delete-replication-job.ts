import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DeleteReplicationJobResponseSchema,
  DeleteReplicationJobRequestSchema,
  ReplicationJobNotFoundExceptionSchema,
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

export const xAmzTargetAwsServerMigrationServiceV20161024DeleteReplicationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
    describeRoute({
      operationId: 'DeleteReplicationJob',
      description:
        '<p>Deletes the specified replication job.</p> <p>After you delete a replication job, there are no further replication runs. Amazon Web Services deletes the contents of the Amazon S3 bucket used to store Server Migration Service artifacts. The AMIs created by the replication runs are not deleted.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteReplicationJobResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingRequiredParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ReplicationJobNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReplicationJobNotFoundExceptionSchema)),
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
          'x-amz-target': Type.Literal(
            'AWSServerMigrationService_V2016_10_24.DeleteReplicationJob',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteReplicationJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
