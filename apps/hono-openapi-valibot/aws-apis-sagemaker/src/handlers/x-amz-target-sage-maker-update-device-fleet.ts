import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceInUseSchema, UpdateDeviceFleetRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateDeviceFleet',
  describeRoute({
    operationId: 'UpdateDeviceFleet',
    description: 'Updates a fleet of devices.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.UpdateDeviceFleet'),
    }),
  ),
  validator('json', UpdateDeviceFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
