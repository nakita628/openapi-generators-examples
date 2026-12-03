import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeConfigurationRecorderStatusResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NoSuchConfigurationRecorderException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoSuchConfigurationRecorderExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal('StarlingDoveService.DescribeConfigurationRecorderStatus'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeConfigurationRecorderStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
