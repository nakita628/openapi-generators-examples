import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TestMetricFilterResponseSchema,
  TestMetricFilterRequestSchema,
} from '../components'

export const xAmzTargetLogs20140328TestMetricFilterHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.TestMetricFilter',
  describeRoute({
    operationId: 'TestMetricFilter',
    description:
      'Tests the filter pattern of a metric filter against a sample of log event messages. You can use this operation to validate the correctness of a metric filter pattern.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TestMetricFilterResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      'x-amz-target': z.literal('Logs_20140328.TestMetricFilter'),
    }),
  ),
  validator('json', TestMetricFilterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
