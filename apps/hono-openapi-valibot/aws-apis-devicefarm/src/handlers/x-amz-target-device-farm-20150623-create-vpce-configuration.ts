import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  CreateVPCEConfigurationResultSchema,
  CreateVPCEConfigurationRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623CreateVpceConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateVPCEConfiguration',
  describeRoute({
    operationId: 'CreateVPCEConfiguration',
    description:
      'Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC) endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateVPCEConfigurationResultSchema) } },
      },
      '480': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('DeviceFarm_20150623.CreateVPCEConfiguration'),
    }),
  ),
  validator('json', CreateVPCEConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
