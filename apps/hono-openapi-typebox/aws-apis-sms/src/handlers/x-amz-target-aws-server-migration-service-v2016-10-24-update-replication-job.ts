import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnauthorizedOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InternalErrorSchema,
  OperationNotPermittedExceptionSchema,
  ServerCannotBeReplicatedExceptionSchema,
  TemporarilyUnavailableExceptionSchema,
  ReplicationJobNotFoundExceptionSchema,
  UpdateReplicationJobResponseSchema,
  UpdateReplicationJobRequestSchema,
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

export const xAmzTargetAwsServerMigrationServiceV20161024UpdateReplicationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
    describeRoute({
      operationId: 'UpdateReplicationJob',
      description: 'Updates the specified settings for the specified replication job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateReplicationJobResponseSchema)),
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
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServerCannotBeReplicatedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServerCannotBeReplicatedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ReplicationJobNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReplicationJobNotFoundExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InternalError',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalErrorSchema)) },
          },
        },
        '487': {
          description: 'TemporarilyUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TemporarilyUnavailableExceptionSchema)),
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
            'AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateReplicationJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
