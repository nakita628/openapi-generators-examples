import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateScalingPlanResponseSchema,
  CreateScalingPlanRequestSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
} from '../components'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
    describeRoute({
      operationId: 'CreateScalingPlan',
      description: 'Creates a scaling plan. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateScalingPlanResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConcurrentUpdateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentUpdateExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServiceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServiceExceptionSchema)),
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
          'x-amz-target': Schema.Literal('AnyScaleScalingPlannerFrontendService.CreateScalingPlan'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateScalingPlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
