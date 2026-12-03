import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  AccessDeniedFaultSchema,
  ResourceQuotaExceededFaultSchema,
  ReplicationSubnetGroupDoesNotCoverEnoughAZsSchema,
  InvalidSubnetSchema,
  ModifyReplicationSubnetGroupResponseSchema,
  ModifyReplicationSubnetGroupMessageSchema,
  SubnetAlreadyInUseSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101ModifyReplicationSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
  describeRoute({
    operationId: 'ModifyReplicationSubnetGroup',
    description: 'Modifies the settings for the specified replication subnet group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModifyReplicationSubnetGroupResponseSchema)),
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
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceQuotaExceededFaultSchema)),
          },
        },
      },
      '483': {
        description: 'SubnetAlreadyInUse',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetAlreadyInUseSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.ModifyReplicationSubnetGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ModifyReplicationSubnetGroupMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
