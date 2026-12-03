import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  AcceleratorNotFoundExceptionSchema,
  DescribeAcceleratorResponseSchema,
  DescribeAcceleratorRequestSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.DescribeAccelerator',
  describeRoute({
    operationId: 'DescribeAccelerator',
    description: 'Describe an accelerator. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAcceleratorResponseSchema) } },
      },
      '480': {
        description: 'AcceleratorNotFoundException',
        content: { 'application/json': { schema: resolver(AcceleratorNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '482': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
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
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeAccelerator'),
    }),
  ),
  validator('json', DescribeAcceleratorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
