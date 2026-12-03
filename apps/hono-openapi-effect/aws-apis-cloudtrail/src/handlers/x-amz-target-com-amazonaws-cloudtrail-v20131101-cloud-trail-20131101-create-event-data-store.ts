import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidTagParameterExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  ConflictExceptionSchema,
  InvalidParameterExceptionSchema,
  CreateEventDataStoreResponseSchema,
  CreateEventDataStoreRequestSchema,
  EventDataStoreAlreadyExistsExceptionSchema,
  EventDataStoreMaxLimitExceededExceptionSchema,
  InvalidEventSelectorsExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  InvalidKmsKeyIdExceptionSchema,
  KmsKeyNotFoundExceptionSchema,
  KmsExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStoreHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateEventDataStore',
    describeRoute({
      operationId: 'CreateEventDataStore',
      description: 'Creates a new event data store.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateEventDataStoreResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EventDataStoreAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(EventDataStoreAlreadyExistsExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'EventDataStoreMaxLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(EventDataStoreMaxLimitExceededExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'InvalidEventSelectorsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidEventSelectorsExceptionSchema)),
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
          description: 'InvalidTagParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidTagParameterExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientEncryptionPolicyExceptionSchema),
              ),
            },
          },
        },
        '489': {
          description: 'InvalidKmsKeyIdException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidKmsKeyIdExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'KmsKeyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KmsKeyNotFoundExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'KmsException',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(KmsExceptionSchema)) },
          },
        },
        '492': {
          description: 'CloudTrailAccessNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CloudTrailAccessNotEnabledExceptionSchema),
              ),
            },
          },
        },
        '493': {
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
        '494': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema),
              ),
            },
          },
        },
        '495': {
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationsNotInUseExceptionSchema)),
            },
          },
        },
        '496': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OrganizationNotInAllFeaturesModeExceptionSchema),
              ),
            },
          },
        },
        '497': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema),
              ),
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateEventDataStore',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateEventDataStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
