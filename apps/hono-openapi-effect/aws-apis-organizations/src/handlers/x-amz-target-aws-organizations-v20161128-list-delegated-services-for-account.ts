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
  UnsupportedAPIEndpointExceptionSchema,
  AccountNotFoundExceptionSchema,
  AccountNotRegisteredExceptionSchema,
  ListDelegatedServicesForAccountResponseSchema,
  ListDelegatedServicesForAccountRequestSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128ListDelegatedServicesForAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
    describeRoute({
      operationId: 'ListDelegatedServicesForAccount',
      description:
        "<p>List the Amazon Web Services services for which the specified account is a delegated administrator.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListDelegatedServicesForAccountResponseSchema),
              ),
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
          description: 'AccountNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccountNotRegisteredException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountNotRegisteredExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AWSOrganizationsNotInUseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AWSOrganizationsNotInUseExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConstraintViolationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConstraintViolationExceptionSchema)),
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
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
            'AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ListDelegatedServicesForAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
