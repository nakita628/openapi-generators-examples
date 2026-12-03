import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { InternalServiceExceptionSchema, GetDeviceRegistrationResultSchema } from '../components'

export const getDeviceRegistrationHandler = new Hono().post(
  '/GetDeviceRegistration',
  describeRoute({
    operationId: 'GetDeviceRegistration',
    description: 'Use to check if a device is registered with SageMaker Edge Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeviceRegistrationResultSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      DeviceName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({
          description:
            'The unique name of the device you want to get the registration status from.',
        }),
      DeviceFleetName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({ description: 'The name of the fleet that the device belongs to.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
