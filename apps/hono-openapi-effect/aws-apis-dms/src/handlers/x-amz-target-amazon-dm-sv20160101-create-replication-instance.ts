import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  AccessDeniedFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  CreateReplicationInstanceResponseSchema,
  CreateReplicationInstanceMessageSchema,
  InsufficientResourceCapacityFaultSchema,
  StorageQuotaExceededFaultSchema,
  ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
  InvalidSubnetSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101CreateReplicationInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance',
  describeRoute({
    operationId: 'CreateReplicationInstance',
    description:
      '<p>Creates the replication instance using the specified parameters.</p> <p>DMS requires that your account have certain roles with appropriate permissions before you can create a replication instance. For information on the required roles, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.APIRole">Creating the IAM Roles to Use With the CLI and DMS API</a>. For information on the required permissions, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.IAMPermissions">IAM Permissions Needed to Use DMS</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateReplicationInstanceResponseSchema)),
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
        description: 'ResourceAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsFaultSchema)),
          },
        },
      },
      '482': {
        description: 'InsufficientResourceCapacityFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InsufficientResourceCapacityFaultSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceQuotaExceededFaultSchema)),
          },
        },
      },
      '484': {
        description: 'StorageQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StorageQuotaExceededFaultSchema)),
          },
        },
      },
      '485': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
          },
        },
      },
      '486': {
        description: 'ReplicationSubnetGroupDoesNotCoverEnoughAZs',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema),
            ),
          },
        },
      },
      '487': {
        description: 'InvalidResourceStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceStateFaultSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidSubnet',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetSchema)) },
        },
      },
      '489': {
        description: 'KMSKeyNotAccessibleFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSKeyNotAccessibleFaultSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.CreateReplicationInstance'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateReplicationInstanceMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
