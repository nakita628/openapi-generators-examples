import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(ListVPCEConfigurationsResultSchema) } },
      },
      '480': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '481': {
        description: 'ServiceAccountException',
        content: { 'application/json': { schema: resolver(ServiceAccountExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('DeviceFarm_20150623.ListVPCEConfigurations'),
    }),
  ),
  validator('json', ListVPCEConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
