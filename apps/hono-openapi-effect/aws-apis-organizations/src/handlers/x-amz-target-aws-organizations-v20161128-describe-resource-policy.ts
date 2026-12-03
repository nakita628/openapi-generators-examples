import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  ResourcePolicyNotFoundExceptionSchema,
  DescribeResourcePolicyResponseSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128DescribeResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy',
  describeRoute({
    operationId: 'DescribeResourcePolicy',
    description:
      "<p>Retrieves information about a resource policy.</p> <p>You can only call this operation from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeResourcePolicyResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'UnsupportedAPIEndpointException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedAPIEndpointExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AWSOrganizationsNotInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AWSOrganizationsNotInUseExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ResourcePolicyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourcePolicyNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ConstraintViolationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConstraintViolationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSOrganizationsV20161128.DescribeResourcePolicy'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
