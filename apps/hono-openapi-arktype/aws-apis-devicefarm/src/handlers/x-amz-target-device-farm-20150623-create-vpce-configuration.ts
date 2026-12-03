import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DeviceFarm_20150623.CreateVPCEConfiguration'",
    }),
  ),
  validator('json', CreateVPCEConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
