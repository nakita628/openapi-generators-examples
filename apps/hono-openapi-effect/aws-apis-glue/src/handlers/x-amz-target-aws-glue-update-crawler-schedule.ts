import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  SchedulerTransitioningExceptionSchema,
  VersionMismatchExceptionSchema,
  UpdateCrawlerScheduleResponseSchema,
  UpdateCrawlerScheduleRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueUpdateCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
  describeRoute({
    operationId: 'UpdateCrawlerSchedule',
    description: 'Updates the schedule of a crawler using a <code>cron</code> expression. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateCrawlerScheduleResponseSchema)),
          },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'VersionMismatchException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(VersionMismatchExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'SchedulerTransitioningException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SchedulerTransitioningExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationTimeoutExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSGlue.UpdateCrawlerSchedule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateCrawlerScheduleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
