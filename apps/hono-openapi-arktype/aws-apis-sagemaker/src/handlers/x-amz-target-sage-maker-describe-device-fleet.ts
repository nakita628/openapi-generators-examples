import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeDeviceFleet'",
    }),
  ),
  validator('json', DescribeDeviceFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
