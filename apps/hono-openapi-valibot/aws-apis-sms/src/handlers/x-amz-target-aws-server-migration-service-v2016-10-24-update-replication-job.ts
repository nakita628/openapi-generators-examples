import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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

export const xAmzTargetAwsServerMigrationServiceV20161024UpdateReplicationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.UpdateReplicationJob',
    describeRoute({
      operationId: 'UpdateReplicationJob',
      description: 'Updates the specified settings for the specified replication job.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateReplicationJobResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: {
            'application/json': { schema: resolver(MissingRequiredParameterExceptionSchema) },
          },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '483': {
          description: 'UnauthorizedOperationException',
          content: {
            'application/json': { schema: resolver(UnauthorizedOperationExceptionSchema) },
          },
        },
        '484': {
          description: 'ServerCannotBeReplicatedException',
          content: {
            'application/json': { schema: resolver(ServerCannotBeReplicatedExceptionSchema) },
          },
        },
        '485': {
          description: 'ReplicationJobNotFoundException',
          content: {
            'application/json': { schema: resolver(ReplicationJobNotFoundExceptionSchema) },
          },
        },
        '486': {
          description: 'InternalError',
          content: { 'application/json': { schema: resolver(InternalErrorSchema) } },
        },
        '487': {
          description: 'TemporarilyUnavailableException',
          content: {
            'application/json': { schema: resolver(TemporarilyUnavailableExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSServerMigrationService_V2016_10_24.UpdateReplicationJob'),
      }),
    ),
    validator('json', UpdateReplicationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
