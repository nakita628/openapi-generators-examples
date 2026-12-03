import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoSuchConfigurationRecorderExceptionSchema,
  DescribeConfigurationRecordersResponseSchema,
  DescribeConfigurationRecordersRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConfigurationRecordersHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders',
  describeRoute({
    operationId: 'DescribeConfigurationRecorders',
    description:
      '<p>Returns the details for the specified configuration recorders. If the configuration recorder is not specified, this action returns the details for all configuration recorders associated with the account.</p> <note> <p>Currently, you can specify only one configuration recorder per region in your account.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeConfigurationRecordersResponseSchema) },
        },
      },
      '480': {
        description: 'NoSuchConfigurationRecorderException',
        content: {
          'application/json': { schema: resolver(NoSuchConfigurationRecorderExceptionSchema) },
        },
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
      'x-amz-target': z.literal('StarlingDoveService.DescribeConfigurationRecorders'),
    }),
  ),
  validator('json', DescribeConfigurationRecordersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
