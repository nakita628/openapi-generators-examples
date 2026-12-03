import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceLimitExceededSchema, RegisterDevicesRequestSchema } from '../components'

export const xAmzTargetSageMakerRegisterDevicesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.RegisterDevices',
  describeRoute({
    operationId: 'RegisterDevices',
    description: 'Register devices.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': z.literal('SageMaker.RegisterDevices'),
    }),
  ),
  validator('json', RegisterDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
