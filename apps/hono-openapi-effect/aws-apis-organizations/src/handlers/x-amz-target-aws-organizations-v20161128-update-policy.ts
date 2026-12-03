import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  PolicyNotFoundExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  PolicyChangesInProgressExceptionSchema,
  DuplicatePolicyExceptionSchema,
  MalformedPolicyDocumentExceptionSchema,
  UpdatePolicyResponseSchema,
  UpdatePolicyRequestSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128UpdatePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy',
  describeRoute({
    operationId: 'UpdatePolicy',
    description:
      "<p>Updates an existing policy with a new name, description, or content. If you don't supply any parameter, that value remains unchanged. You can't change a policy's type.</p> <p>This operation can be called only from the organization's management account.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdatePolicyResponseSchema)),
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
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ConstraintViolationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConstraintViolationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DuplicatePolicyException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicatePolicyExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'MalformedPolicyDocumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MalformedPolicyDocumentExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'PolicyNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PolicyNotFoundExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'UnsupportedAPIEndpointException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedAPIEndpointExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'PolicyChangesInProgressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PolicyChangesInProgressExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSOrganizationsV20161128.UpdatePolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdatePolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
