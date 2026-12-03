import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  SchedulerTransitioningExceptionSchema,
  StartCrawlerScheduleResponseSchema,
  StartCrawlerScheduleRequestSchema,
  SchedulerRunningExceptionSchema,
  NoScheduleExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueStartCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartCrawlerSchedule',
  describeRoute({
    operationId: 'StartCrawlerSchedule',
    description:
      'Changes the schedule state of the specified crawler to <code>SCHEDULED</code>, unless the crawler is already running or the schedule state is already <code>SCHEDULED</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartCrawlerScheduleResponseSchema)),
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
        description: 'SchedulerRunningException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SchedulerRunningExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'SchedulerTransitioningException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SchedulerTransitioningExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NoScheduleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoScheduleExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSGlue.StartCrawlerSchedule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartCrawlerScheduleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
