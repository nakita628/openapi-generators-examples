import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OptInRequiredExceptionSchema,
  InternalServerExceptionSchema,
  ServiceUnavailableExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  MissingAuthenticationTokenSchema,
  ThrottlingExceptionSchema,
  GetEC2InstanceRecommendationsResponseSchema,
  GetEC2InstanceRecommendationsRequestSchema,
} from '../components'

export const xAmzTargetComputeOptimizerServiceGetEc2InstanceRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations',
    describeRoute({
      operationId: 'GetEC2InstanceRecommendations',
      description:
        '<p>Returns Amazon EC2 instance recommendations.</p> <p>Compute Optimizer generates recommendations for Amazon Elastic Compute Cloud (Amazon EC2) instances that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetEC2InstanceRecommendationsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'OptInRequiredException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OptInRequiredExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'MissingAuthenticationToken',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MissingAuthenticationTokenSchema)),
            },
          },
        },
        '487': {
          description: 'ThrottlingException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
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
          'x-amz-target': Schema.Literal('ComputeOptimizerService.GetEC2InstanceRecommendations'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetEC2InstanceRecommendationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
