import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SubnetGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  DeleteSubnetGroupResponseSchema,
  DeleteSubnetGroupRequestSchema,
  SubnetGroupInUseFaultSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3DeleteSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup',
  describeRoute({
    operationId: 'DeleteSubnetGroup',
    description:
      '<p>Deletes a subnet group.</p> <note> <p>You cannot delete a subnet group if it is associated with any DAX clusters.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteSubnetGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'SubnetGroupInUseFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetGroupInUseFaultSchema)),
          },
        },
      },
      '481': {
        description: 'SubnetGroupNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetGroupNotFoundFaultSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('AmazonDAXV3.DeleteSubnetGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteSubnetGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
