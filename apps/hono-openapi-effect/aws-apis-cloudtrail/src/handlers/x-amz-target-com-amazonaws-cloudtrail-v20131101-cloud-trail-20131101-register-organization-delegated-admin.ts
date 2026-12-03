import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ConflictExceptionSchema,
  InvalidParameterExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  AccountNotFoundExceptionSchema,
  NotOrganizationManagementAccountExceptionSchema,
  RegisterOrganizationDelegatedAdminResponseSchema,
  RegisterOrganizationDelegatedAdminRequestSchema,
  AccountRegisteredExceptionSchema,
  CannotDelegateManagementAccountExceptionSchema,
  DelegatedAdminAccountLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RegisterOrganizationDelegatedAdminHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
    describeRoute({
      operationId: 'RegisterOrganizationDelegatedAdmin',
      description:
        'Registers an organization’s member account as the CloudTrail delegated administrator.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(RegisterOrganizationDelegatedAdminResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'AccountRegisteredException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountRegisteredExceptionSchema)),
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
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  InsufficientDependencyServiceAccessPermissionExceptionSchema,
                ),
              ),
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
          description: 'CannotDelegateManagementAccountException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CannotDelegateManagementAccountExceptionSchema),
              ),
            },
          },
        },
        '485': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CloudTrailAccessNotEnabledExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'DelegatedAdminAccountLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DelegatedAdminAccountLimitExceededExceptionSchema),
              ),
            },
          },
        },
        '488': {
          description: 'NotOrganizationManagementAccountException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NotOrganizationManagementAccountExceptionSchema),
              ),
            },
          },
        },
        '489': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OrganizationNotInAllFeaturesModeExceptionSchema),
              ),
            },
          },
        },
        '490': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationsNotInUseExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.RegisterOrganizationDelegatedAdmin',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RegisterOrganizationDelegatedAdminRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
