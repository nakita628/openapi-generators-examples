import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.RegisterDevices'",
    }),
  ),
  validator('json', RegisterDevicesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
