import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceLinkedRoleNotFoundFaultSchema,
  CreateSubnetGroupResponseSchema,
  CreateSubnetGroupRequestSchema,
  SubnetGroupAlreadyExistsFaultSchema,
  SubnetGroupQuotaExceededFaultSchema,
  SubnetQuotaExceededFaultSchema,
  InvalidSubnetSchema,
} from '../components'

export const xAmzTargetAmazonDaxv3CreateSubnetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup',
  describeRoute({
    operationId: 'CreateSubnetGroup',
    description: 'Creates a new subnet group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateSubnetGroupResponseSchema)),
          },
        },
      },
      '480': {
        description: 'SubnetGroupAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetGroupAlreadyExistsFaultSchema)),
          },
        },
      },
      '481': {
        description: 'SubnetGroupQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetGroupQuotaExceededFaultSchema)),
          },
        },
      },
      '482': {
        description: 'SubnetQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetQuotaExceededFaultSchema)),
          },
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
        'x-amz-target': Schema.Literal('AmazonDAXV3.CreateSubnetGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateSubnetGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
