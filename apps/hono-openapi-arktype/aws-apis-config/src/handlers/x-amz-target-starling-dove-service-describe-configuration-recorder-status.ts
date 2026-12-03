import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.DescribeConfigurationRecorderStatus'",
      }),
    ),
    validator('json', DescribeConfigurationRecorderStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
