import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ListBusinessReportSchedulesResponseSchema,
  ListBusinessReportSchedulesRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessListBusinessReportSchedulesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
  describeRoute({
    operationId: 'ListBusinessReportSchedules',
    description:
      'Lists the details of the schedules that a user configured. A download URL of the report associated with each schedule is returned every time this action is called. A new download URL is returned each time, and is valid for 24 hours.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListBusinessReportSchedulesResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.ListBusinessReportSchedules'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListBusinessReportSchedulesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
