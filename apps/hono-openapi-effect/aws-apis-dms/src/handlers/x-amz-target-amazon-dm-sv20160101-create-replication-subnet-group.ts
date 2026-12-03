import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  AccessDeniedFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
  InvalidSubnetSchema,
  CreateReplicationSubnetGroupResponseSchema,
  CreateReplicationSubnetGroupMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101CreateReplicationSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
  describeRoute({
    operationId: 'CreateReplicationSubnetGroup',
    description:
      '<p>Creates a replication subnet group given a list of the subnet IDs in a VPC.</p> <p>The VPC needs to have at least one subnet in at least two availability zones in the Amazon Web Services Region, otherwise the service will throw a <code>ReplicationSubnetGroupDoesNotCoverEnoughAZs</code> exception.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateReplicationSubnetGroupResponseSchema)),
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
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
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
        description: 'ReplicationSubnetGroupDoesNotCoverEnoughAZs',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema),
            ),
          },
        },
      },
      '485': {
        description: 'InvalidSubnet',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetSchema)) },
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.CreateReplicationSubnetGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateReplicationSubnetGroupMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
