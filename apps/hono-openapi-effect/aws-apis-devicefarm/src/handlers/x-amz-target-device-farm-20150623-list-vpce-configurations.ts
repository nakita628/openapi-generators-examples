import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ArgumentExceptionSchema,
  ServiceAccountExceptionSchema,
  ListVPCEConfigurationsResultSchema,
  ListVPCEConfigurationsRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ListVpceConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListVPCEConfigurations',
  describeRoute({
    operationId: 'ListVPCEConfigurations',
    description:
      'Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListVPCEConfigurationsResultSchema)),
          },
        },
      },
      '480': {
        description: 'ArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ArgumentExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ServiceAccountException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceAccountExceptionSchema)),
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
        'x-amz-target': Schema.Literal('DeviceFarm_20150623.ListVPCEConfigurations'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListVPCEConfigurationsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
