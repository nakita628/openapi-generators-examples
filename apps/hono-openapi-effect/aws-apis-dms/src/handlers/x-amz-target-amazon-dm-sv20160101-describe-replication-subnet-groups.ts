import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  DescribeReplicationSubnetGroupsResponseSchema,
  DescribeReplicationSubnetGroupsMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationSubnetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
  describeRoute({
    operationId: 'DescribeReplicationSubnetGroups',
    description: 'Returns information about the replication subnet groups.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeReplicationSubnetGroupsResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxRecords: Schema.optionalKey(Schema.String),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.DescribeReplicationSubnetGroups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeReplicationSubnetGroupsMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
