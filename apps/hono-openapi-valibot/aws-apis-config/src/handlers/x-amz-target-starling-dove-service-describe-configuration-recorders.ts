import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.DescribeConfigurationRecorders'),
    }),
  ),
  validator('json', DescribeConfigurationRecordersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
