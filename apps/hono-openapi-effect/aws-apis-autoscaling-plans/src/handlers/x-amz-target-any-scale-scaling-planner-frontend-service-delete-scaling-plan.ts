import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  DeleteScalingPlanResponseSchema,
  DeleteScalingPlanRequestSchema,
  ObjectNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
    describeRoute({
      operationId: 'DeleteScalingPlan',
      description:
        '<p>Deletes the specified scaling plan.</p> <p>Deleting a scaling plan deletes the underlying <a>ScalingInstruction</a> for all of the scalable resources that are covered by the plan.</p> <p>If the plan has launched resources or has scaling activities in progress, you must delete those resources separately.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteScalingPlanResponseSchema)),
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
          description: 'ObjectNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectNotFoundExceptionSchema)),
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
          'x-amz-target': Schema.Literal('AnyScaleScalingPlannerFrontendService.DeleteScalingPlan'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteScalingPlanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
