import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeScalingPlansResponseSchema,
  DescribeScalingPlansRequestSchema,
} from '../components'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
    describeRoute({
      operationId: 'DescribeScalingPlans',
      description: 'Describes one or more of your scaling plans.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeScalingPlansResponseSchema)),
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
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeScalingPlansRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
