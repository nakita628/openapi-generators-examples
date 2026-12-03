import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  DescribeDeviceResponseSchema,
  DescribeDeviceRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeDeviceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeDevice',
  describeRoute({
    operationId: 'DescribeDevice',
    description: 'Describes the device.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDeviceResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': v.literal('SageMaker.DescribeDevice'),
    }),
  ),
  validator('json', DescribeDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
