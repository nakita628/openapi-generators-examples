import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AssociateDeviceWithNetworkProfileResponseSchema,
  AssociateDeviceWithNetworkProfileRequestSchema,
  DeviceNotRegisteredExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.AssociateDeviceWithNetworkProfile',
  describeRoute({
    operationId: 'AssociateDeviceWithNetworkProfile',
    description: 'Associates a device with the specified network profile.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateDeviceWithNetworkProfileResponseSchema) },
        },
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
      'x-amz-target': z.literal('AlexaForBusiness.AssociateDeviceWithNetworkProfile'),
    }),
  ),
  validator('json', AssociateDeviceWithNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
