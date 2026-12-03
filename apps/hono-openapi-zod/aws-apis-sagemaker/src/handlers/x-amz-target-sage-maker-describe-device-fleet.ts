import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeDeviceFleetResponseSchema,
  DescribeDeviceFleetRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeDeviceFleetHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeDeviceFleet',
  describeRoute({
    operationId: 'DescribeDeviceFleet',
    description: 'A description of the fleet the device belongs to.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDeviceFleetResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeDeviceFleet'),
    }),
  ),
  validator('json', DescribeDeviceFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
