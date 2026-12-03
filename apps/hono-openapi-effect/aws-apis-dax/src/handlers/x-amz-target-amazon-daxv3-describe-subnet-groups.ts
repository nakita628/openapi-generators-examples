import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SubnetGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  DescribeSubnetGroupsResponseSchema,
  DescribeSubnetGroupsRequestSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3DescribeSubnetGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
  describeRoute({
    operationId: 'DescribeSubnetGroups',
    description:
      'Returns a list of subnet group descriptions. If a subnet group name is specified, the list will contain only the description of that group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeSubnetGroupsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'SubnetGroupNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetGroupNotFoundFaultSchema)),
          },
        },
      },
      '481': {
        description: 'ServiceLinkedRoleNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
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
        'x-amz-target': Schema.Literal('AmazonDAXV3.DescribeSubnetGroups'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeSubnetGroupsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
