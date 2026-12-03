import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
  InvalidOperationExceptionSchema,
  UpdateVPCEConfigurationResultSchema,
  UpdateVPCEConfigurationRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623UpdateVpceConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateVPCEConfiguration',
  describeRoute({
    operationId: 'UpdateVPCEConfiguration',
    description:
      'Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateVPCEConfigurationResultSchema) } },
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
      '483': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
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
      'x-amz-target': z.literal('DeviceFarm_20150623.UpdateVPCEConfiguration'),
    }),
  ),
  validator('json', UpdateVPCEConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
