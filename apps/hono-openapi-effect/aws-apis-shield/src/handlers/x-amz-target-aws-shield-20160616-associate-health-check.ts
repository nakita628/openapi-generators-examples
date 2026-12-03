import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalErrorExceptionSchema,
  LimitsExceededExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AssociateHealthCheckResponseSchema,
  AssociateHealthCheckRequestSchema,
  InvalidResourceExceptionSchema,
} from '../components'

export const xAmzTargetAwsShield20160616AssociateHealthCheckHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.AssociateHealthCheck',
  describeRoute({
    operationId: 'AssociateHealthCheck',
    description:
      '<p>Adds health-based detection to the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. </p> <p>You define the health check in Route 53 and then associate it with your Shield Advanced protection. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html#ddos-advanced-health-check-option">Shield Advanced Health-Based Detection</a> in the <i>WAF Developer Guide</i>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AssociateHealthCheckResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LimitsExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitsExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OptimisticLockException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OptimisticLockExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSShield_20160616.AssociateHealthCheck'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AssociateHealthCheckRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
