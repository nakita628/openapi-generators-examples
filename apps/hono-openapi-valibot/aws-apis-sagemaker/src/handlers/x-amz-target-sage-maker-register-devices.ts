import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.RegisterDevices'),
    }),
  ),
  validator('json', RegisterDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
