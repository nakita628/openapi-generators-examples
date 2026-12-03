import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  DataUnavailableExceptionSchema,
  GetSavingsPlansUtilizationResponseSchema,
  GetSavingsPlansUtilizationRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetSavingsPlansUtilizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization',
  describeRoute({
    operationId: 'GetSavingsPlansUtilization',
    description:
      "<p>Retrieves the Savings Plans utilization for your account across date ranges with daily or monthly granularity. Management account in an organization have access to member accounts. You can use <code>GetDimensionValues</code> in <code>SAVINGS_PLANS</code> to determine the possible dimension values.</p> <note> <p>You can't group by any dimension values for <code>GetSavingsPlansUtilization</code>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetSavingsPlansUtilizationResponseSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DataUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DataUnavailableExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.GetSavingsPlansUtilization'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetSavingsPlansUtilizationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
