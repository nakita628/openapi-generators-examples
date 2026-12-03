import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
  GetVPCEConfigurationResultSchema,
  GetVPCEConfigurationRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623GetVpceConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetVPCEConfiguration',
  describeRoute({
    operationId: 'GetVPCEConfiguration',
    description:
      'Returns information about the configuration settings for your Amazon Virtual Private Cloud (VPC) endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetVPCEConfigurationResultSchema) } },
      },
      '480': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '481': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('DeviceFarm_20150623.GetVPCEConfiguration'),
    }),
  ),
  validator('json', GetVPCEConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
