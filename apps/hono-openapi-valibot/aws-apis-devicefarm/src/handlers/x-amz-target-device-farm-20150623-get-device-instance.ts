import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  GetDeviceInstanceResultSchema,
  GetDeviceInstanceRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623GetDeviceInstanceHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetDeviceInstance',
  describeRoute({
    operationId: 'GetDeviceInstance',
    description:
      'Returns information about a device instance that belongs to a private device fleet.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeviceInstanceResultSchema) } },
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
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': v.literal('DeviceFarm_20150623.GetDeviceInstance'),
    }),
  ),
  validator('json', GetDeviceInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
