import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AlexaForBusiness.AssociateDeviceWithNetworkProfile'),
    }),
  ),
  validator('json', AssociateDeviceWithNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
