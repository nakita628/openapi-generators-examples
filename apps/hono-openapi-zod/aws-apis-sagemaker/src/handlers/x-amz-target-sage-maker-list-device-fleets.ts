import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListDeviceFleetsResponseSchema, ListDeviceFleetsRequestSchema } from '../components'

export const xAmzTargetSageMakerListDeviceFleetsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListDeviceFleets',
  describeRoute({
    operationId: 'ListDeviceFleets',
    description: 'Returns a list of devices in the fleet.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDeviceFleetsResponseSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('SageMaker.ListDeviceFleets'),
    }),
  ),
  validator('json', ListDeviceFleetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
