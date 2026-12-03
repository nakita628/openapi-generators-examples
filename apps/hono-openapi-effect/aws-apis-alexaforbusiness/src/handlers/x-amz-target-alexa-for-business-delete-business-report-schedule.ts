import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteBusinessReportScheduleResponseSchema,
  DeleteBusinessReportScheduleRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteBusinessReportScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule',
  describeRoute({
    operationId: 'DeleteBusinessReportSchedule',
    description: 'Deletes the recurring report delivery schedule with the specified schedule ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteBusinessReportScheduleResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.DeleteBusinessReportSchedule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteBusinessReportScheduleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
