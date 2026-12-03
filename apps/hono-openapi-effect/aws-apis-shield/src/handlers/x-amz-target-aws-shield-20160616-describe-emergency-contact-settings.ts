import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeEmergencyContactSettingsResponseSchema,
  DescribeEmergencyContactSettingsRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DescribeEmergencyContactSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
  describeRoute({
    operationId: 'DescribeEmergencyContactSettings',
    description:
      'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeEmergencyContactSettingsResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSShield_20160616.DescribeEmergencyContactSettings'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeEmergencyContactSettingsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
