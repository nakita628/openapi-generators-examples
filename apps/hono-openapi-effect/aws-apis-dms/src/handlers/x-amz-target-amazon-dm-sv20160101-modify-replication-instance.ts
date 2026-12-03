import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  InsufficientResourceCapacityFaultSchema,
  StorageQuotaExceededFaultSchema,
  ModifyReplicationInstanceResponseSchema,
  ModifyReplicationInstanceMessageSchema,
  UpgradeDependencyFailureFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
  describeRoute({
    operationId: 'ModifyReplicationInstance',
    description:
      '<p>Modifies the replication instance to apply new settings. You can change one or more parameters by specifying these parameters and the new values in the request.</p> <p>Some settings are applied during the maintenance window.</p> <p/>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModifyReplicationInstanceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedFaultSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidResourceStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateFaultSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsFaultSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
          },
        },
      },
      '484': {
        description: 'InsufficientResourceCapacityFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InsufficientResourceCapacityFaultSchema)),
          },
        },
      },
      '485': {
        description: 'StorageQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StorageQuotaExceededFaultSchema)),
          },
        },
      },
      '486': {
        description: 'UpgradeDependencyFailureFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpgradeDependencyFailureFaultSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.ModifyReplicationInstance'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ModifyReplicationInstanceMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
