import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AlreadyExistsExceptionSchema,
  CreateBusinessReportScheduleResponseSchema,
  CreateBusinessReportScheduleRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateBusinessReportScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule',
  describeRoute({
    operationId: 'CreateBusinessReportSchedule',
    description:
      'Creates a recurring schedule for usage reports to deliver to the specified S3 location with a specified daily or weekly interval.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateBusinessReportScheduleResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AlreadyExistsExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.CreateBusinessReportSchedule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateBusinessReportScheduleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
