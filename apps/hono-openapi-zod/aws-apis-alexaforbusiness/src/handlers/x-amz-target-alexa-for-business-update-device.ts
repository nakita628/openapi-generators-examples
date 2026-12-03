import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeviceNotRegisteredExceptionSchema,
  UpdateDeviceResponseSchema,
  UpdateDeviceRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateDevice',
  describeRoute({
    operationId: 'UpdateDevice',
    description: 'Updates the device name by device ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateDeviceResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'DeviceNotRegisteredException',
        content: { 'application/json': { schema: resolver(DeviceNotRegisteredExceptionSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.UpdateDevice'),
    }),
  ),
  validator('json', UpdateDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
