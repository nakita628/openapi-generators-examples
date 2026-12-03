import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NoSuchConfigurationRecorderExceptionSchema,
  DescribeConfigurationRecorderStatusResponseSchema,
  DescribeConfigurationRecorderStatusRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus',
    describeRoute({
      operationId: 'DescribeConfigurationRecorderStatus',
      description:
        '<p>Returns the current status of the specified configuration recorder as well as the status of the last recording event for the recorder. If a configuration recorder is not specified, this action returns the status of all configuration recorders associated with the account.</p> <note> <p>Currently, you can specify only one configuration recorder per region in your account. For a detailed status of recording events over time, add your Config events to Amazon CloudWatch metrics and use CloudWatch metrics.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeConfigurationRecorderStatusResponseSchema),
            },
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('StarlingDoveService.DescribeConfigurationRecorderStatus'),
      }),
    ),
    validator('json', DescribeConfigurationRecorderStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
