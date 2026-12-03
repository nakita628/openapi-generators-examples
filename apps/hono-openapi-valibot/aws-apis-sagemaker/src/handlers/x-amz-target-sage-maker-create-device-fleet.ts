import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateDeviceFleetRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateDeviceFleet',
  describeRoute({
    operationId: 'CreateDeviceFleet',
    description: 'Creates a device fleet.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('SageMaker.CreateDeviceFleet'),
    }),
  ),
  validator('json', CreateDeviceFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
