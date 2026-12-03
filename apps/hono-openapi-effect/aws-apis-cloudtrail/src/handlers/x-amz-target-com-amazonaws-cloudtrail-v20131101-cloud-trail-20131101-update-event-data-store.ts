import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidEventSelectorsExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  InvalidKmsKeyIdExceptionSchema,
  KmsKeyNotFoundExceptionSchema,
  KmsExceptionSchema,
  CloudTrailAccessNotEnabledExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  OrganizationsNotInUseExceptionSchema,
  OrganizationNotInAllFeaturesModeExceptionSchema,
  EventDataStoreHasOngoingImportExceptionSchema,
  UpdateEventDataStoreResponseSchema,
  UpdateEventDataStoreRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateEventDataStoreHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateEventDataStore',
    describeRoute({
      operationId: 'UpdateEventDataStore',
      description:
        '<p>Updates an event data store. The required <code>EventDataStore</code> value is an ARN or the ID portion of the ARN. Other parameters are optional, but at least one optional parameter must be specified, or CloudTrail throws an error. <code>RetentionPeriod</code> is in days, and valid values are integers between 90 and 2557. By default, <code>TerminationProtection</code> is enabled.</p> <p>For event data stores for CloudTrail events, <code>AdvancedEventSelectors</code> includes or excludes management and data events in your event data store. For more information about <code>AdvancedEventSelectors</code>, see <a>PutEventSelectorsRequest$AdvancedEventSelectors</a>. </p> <p> For event data stores for Config configuration items, Audit Manager evidence, or non-Amazon Web Services events, <code>AdvancedEventSelectors</code> includes events of that type in your event data store.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateEventDataStoreResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EventDataStoreARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventDataStoreARNInvalidExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventDataStoreNotFoundExceptionSchema)),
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
          description: 'EventDataStoreHasOngoingImportException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(EventDataStoreHasOngoingImportExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'InactiveEventDataStoreException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InactiveEventDataStoreExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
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
          description: 'OrganizationsNotInUseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationsNotInUseExceptionSchema)),
            },
          },
        },
        '495': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema),
              ),
            },
          },
        },
        '496': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema),
              ),
            },
          },
        },
        '497': {
          description: 'OrganizationNotInAllFeaturesModeException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OrganizationNotInAllFeaturesModeExceptionSchema),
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateEventDataStore',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateEventDataStoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
