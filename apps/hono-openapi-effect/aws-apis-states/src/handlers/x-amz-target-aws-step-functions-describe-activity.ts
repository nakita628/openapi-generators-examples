import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidArnSchema,
  DescribeActivityOutputSchema,
  DescribeActivityInputSchema,
  ActivityDoesNotExistSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsDescribeActivityHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeActivity',
  describeRoute({
    operationId: 'DescribeActivity',
    description:
      '<p>Describes an activity.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeActivityOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ActivityDoesNotExist',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ActivityDoesNotExistSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArn',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArnSchema)) },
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.DescribeActivity'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeActivityInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
