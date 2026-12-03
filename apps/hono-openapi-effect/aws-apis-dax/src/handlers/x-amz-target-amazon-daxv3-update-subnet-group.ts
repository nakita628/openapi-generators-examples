import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SubnetGroupNotFoundFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  SubnetQuotaExceededFaultSchema,
  InvalidSubnetSchema,
  UpdateSubnetGroupResponseSchema,
  UpdateSubnetGroupRequestSchema,
  SubnetInUseSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3UpdateSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
  describeRoute({
    operationId: 'UpdateSubnetGroup',
    description: 'Modifies an existing subnet group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateSubnetGroupResponseSchema)),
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
        description: 'SubnetQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetQuotaExceededFaultSchema)),
          },
        },
      },
      '482': {
        description: 'SubnetInUse',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubnetInUseSchema)) },
        },
      },
      '483': {
        description: 'InvalidSubnet',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetSchema)) },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AmazonDAXV3.UpdateSubnetGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateSubnetGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
