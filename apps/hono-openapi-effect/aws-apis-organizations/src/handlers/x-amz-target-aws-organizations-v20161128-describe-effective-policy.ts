import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  InvalidInputExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  TargetNotFoundExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  DescribeEffectivePolicyResponseSchema,
  DescribeEffectivePolicyRequestSchema,
  EffectivePolicyNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128DescribeEffectivePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy',
  describeRoute({
    operationId: 'DescribeEffectivePolicy',
    description:
      '<p>Returns the contents of the effective policy for specified policy type and account. The effective policy is the aggregation of any policies of the specified type that the account inherits, plus any policy of that type that is directly attached to the account.</p> <p>This operation applies only to policy types <i>other</i> than service control policies (SCPs).</p> <p>For more information about policy inheritance, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies-inheritance.html">How Policy Inheritance Works</a> in the <i>Organizations User Guide</i>.</p> <p>This operation can be called only from the organization\'s management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeEffectivePolicyResponseSchema)),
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
        description: 'AWSOrganizationsNotInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AWSOrganizationsNotInUseExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ConstraintViolationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConstraintViolationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'TargetNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TargetNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'EffectivePolicyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EffectivePolicyNotFoundExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'UnsupportedAPIEndpointException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedAPIEndpointExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSOrganizationsV20161128.DescribeEffectivePolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeEffectivePolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
