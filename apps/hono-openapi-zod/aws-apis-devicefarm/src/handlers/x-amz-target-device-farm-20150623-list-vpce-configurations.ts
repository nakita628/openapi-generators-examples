import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DeviceFarm_20150623.ListVPCEConfigurations'),
    }),
  ),
  validator('json', ListVPCEConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
