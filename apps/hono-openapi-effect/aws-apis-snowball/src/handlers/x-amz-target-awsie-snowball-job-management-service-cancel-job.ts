import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  KMSRequestFailedExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  CancelJobResultSchema,
  CancelJobRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCancelJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob',
  describeRoute({
    operationId: 'CancelJob',
    description:
      "Cancels the specified job. You can only cancel a job before its <code>JobState</code> value changes to <code>PreparingAppliance</code>. Requesting the <code>ListJobs</code> or <code>DescribeJob</code> action returns a job's <code>JobState</code> as part of the response element data returned.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CancelJobResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidJobStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidJobStateExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'KMSRequestFailedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSRequestFailedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSIESnowballJobManagementService.CancelJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CancelJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
